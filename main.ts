import { Notice, Plugin, PluginSettingTab, Setting, requestUrl } from 'obsidian';
import type { App, Editor, MarkdownFileInfo, SettingDefinitionItem } from 'obsidian';

import {
  asBareUrl,
  canLinkAt,
  extractTitle,
  findTargetInLine,
  isSkipped,
  isUselessTitle,
  linkableCopies,
  locateUrl,
  markdownLink,
  parseSkipList,
} from './src/logic.ts';
import { findBareUrls, planRewrite, runPool, summary, uniqueUrls, withinRanges } from './src/bulk.ts';
import { t } from './src/i18n.ts';
import { moreDefinitions, renderMore } from './src/more-link.ts';

interface LinkTitleSettings {
  /** Fetch the title when a bare URL is pasted. The commands work either way. */
  titleOnPaste: boolean;
  /** One domain per line; subdomains count. Pages on these are never requested. */
  skipDomains: string;
}

const DEFAULT_SETTINGS: LinkTitleSettings = {
  titleOnPaste: true,
  skipDomains: '',
};

/** Names and descriptions shared by the 1.13+ declarative tab and the older `display()`. */
const TEXT = {
  titleOnPaste: { name: t('setting.titleOnPaste.name'), desc: t('setting.titleOnPaste.desc') },
  skipDomains: { name: t('setting.skipDomains.name'), desc: t('setting.skipDomains.desc') },
};

const TIMEOUT_MS = 10_000;
const PARALLEL = 3;

export default class LinkTitleOnPastePlugin extends Plugin {
  settings: LinkTitleSettings = { ...DEFAULT_SETTINGS };
  /** The running "add titles" job; running the command again sets `cancelled`. */
  private bulk: { cancelled: boolean } | null = null;

  async onload() {
    const data = (await this.loadData()) as Partial<LinkTitleSettings> | null;
    this.settings = { ...DEFAULT_SETTINGS, ...data };

    this.registerEvent(
      this.app.workspace.on('editor-paste', (evt, editor, info) => {
        if (evt.defaultPrevented || !this.settings.titleOnPaste) return;
        const url = asBareUrl(evt.clipboardData?.getData('text/plain') ?? '');
        if (!url || this.skipped(url)) return;
        // A selection means "link this text": Obsidian does that itself.
        if (editor.somethingSelected() || editor.listSelections().length > 1) return;
        const offset = editor.posToOffset(editor.getCursor());
        if (!canLinkAt(editor.getValue(), offset)) return;
        evt.preventDefault();
        const before = linkableCopies(editor.getValue(), url).length;
        // The bare URL goes in first, as Obsidian would paste it, so one undo
        // after the title arrives gives it back.
        editor.replaceSelection(url);
        void this.titleUrlAt(editor, info, url, offset, before);
      }),
    );

    this.addCommand({
      id: 'paste-url-with-title',
      name: t('command.pasteWithTitle'),
      icon: 'clipboard-paste',
      editorCallback: (editor, ctx) => void this.pasteFromClipboard(editor, ctx),
    });

    this.addCommand({
      id: 'fetch-title-for-link',
      name: t('command.fetchTitle'),
      icon: 'link',
      editorCallback: (editor, ctx) => void this.titleUnderCursor(editor, ctx),
    });

    this.addCommand({
      id: 'add-titles-to-links',
      name: t('command.addTitles'),
      icon: 'link-2',
      editorCallback: (editor, ctx) => void this.addTitlesToAll(editor, ctx),
    });

    this.addSettingTab(new LinkTitleSettingTab(this.app, this));
  }

  async saveSettings() {
    await this.saveData(this.settings);
  }

  private skipped(url: string): boolean {
    return isSkipped(url, parseSkipList(this.settings.skipDomains));
  }

  /** The page title for `url`, or null when it has none, is not a web page or cannot be reached. */
  private async fetchTitle(url: string): Promise<string | null> {
    try {
      const request = requestUrl({ url, throw: false, headers: { Accept: 'text/html,application/xhtml+xml' } });
      let timer = 0;
      const timeout = new Promise<null>((resolve) => {
        timer = window.setTimeout(() => resolve(null), TIMEOUT_MS);
      });
      const res = await Promise.race([request, timeout]).finally(() => window.clearTimeout(timer));
      if (!res || res.status >= 400) return null;
      const type = Object.entries(res.headers).find(([k]) => k.toLowerCase() === 'content-type')?.[1] ?? '';
      if (type && !/html|xml/i.test(type)) return null;
      const title = extractTitle(res.text);
      return title && !isUselessTitle(title, url) ? title : null;
    } catch {
      return null;
    }
  }

  /** Turns the bare URL that was just pasted at `offset` into a titled link, wherever it has moved to. */
  private async titleUrlAt(editor: Editor, info: MarkdownFileInfo, url: string, offset: number, before: number) {
    // The editor is reused when the tab opens another note, so remember which one this was.
    const path = info.file?.path;
    const title = await this.fetchTitle(url);
    if (!title || info.file?.path !== path) return;
    const where = locateUrl(editor.getValue(), url, offset, before);
    if (!where) return;
    editor.transaction({
      changes: [{ from: editor.offsetToPos(where.from), to: editor.offsetToPos(where.to), text: markdownLink(title, url) }],
    });
  }

  onunload() {
    if (this.bulk) this.bulk.cancelled = true;
  }

  /**
   * Titles every bare address in the selection (or the whole note): at most
   * three requests at a time, one progress notice, and every result written
   * in a single transaction, so one undo restores the note.
   */
  private async addTitlesToAll(editor: Editor, info: MarkdownFileInfo) {
    if (this.bulk) {
      this.bulk.cancelled = true;
      new Notice(t('notice.cancelled'));
      return;
    }
    const snapshot = editor.getValue();
    const ranges = editor
      .listSelections()
      .map((s) => {
        const a = editor.posToOffset(s.anchor);
        const b = editor.posToOffset(s.head);
        return { from: Math.min(a, b), to: Math.max(a, b) };
      })
      .filter((r) => r.to > r.from);
    const skip = parseSkipList(this.settings.skipDomains);
    const found = withinRanges(findBareUrls(snapshot), ranges);
    const urls = uniqueUrls(found).filter((u) => !isSkipped(u, skip));
    if (found.length === 0) {
      new Notice(t('notice.noneFound'));
      return;
    }
    if (urls.length === 0) {
      new Notice(t('notice.allSkipped'));
      return;
    }

    const job = { cancelled: false };
    this.bulk = job;
    const path = info.file?.path;
    const titles = new Map<string, string | null>();
    const progress = new Notice(t('notice.progress', { done: 0, total: urls.length }), 0);
    try {
      await runPool(
        urls,
        PARALLEL,
        async (url) => {
          titles.set(url, await this.fetchTitle(url));
          progress.setMessage(t('notice.progress', { done: titles.size, total: urls.length }));
        },
        () => job.cancelled,
      );
      if (job.cancelled) return;
      // The editor is reused when the tab opens another note: write only if it is still this one.
      if (info.file?.path !== path) return;
      const plan = planRewrite(snapshot, editor.getValue(), found, titles);
      if (plan.edits.length > 0) {
        editor.transaction({
          changes: plan.edits.map((e) => ({ from: editor.offsetToPos(e.from), to: editor.offsetToPos(e.to), text: e.text })),
        });
      }
      // Skipped-domain addresses were never requested and stay as they were.
      new Notice(summary(plan.added, plan.left));
    } finally {
      progress.hide();
      if (this.bulk === job) this.bulk = null;
    }
  }

  private async pasteFromClipboard(editor: Editor, info: MarkdownFileInfo) {
    let text = '';
    try {
      text = await navigator.clipboard.readText();
    } catch {
      new Notice(t('notice.noClipboard'));
      return;
    }
    const url = asBareUrl(text);
    if (!url) {
      new Notice(t('notice.notAnAddress'));
      return;
    }
    const offset = editor.posToOffset(editor.getCursor('from'));
    const before = linkableCopies(editor.getValue(), url).length;
    editor.replaceSelection(url);
    if (this.skipped(url)) return;
    await this.titleUrlAt(editor, info, url, offset, before);
  }

  private async titleUnderCursor(editor: Editor, info: MarkdownFileInfo) {
    const cursor = editor.getCursor();
    const path = info.file?.path;
    const target = findTargetInLine(editor.getLine(cursor.line), cursor.ch);
    if (!target) {
      new Notice(t('notice.noAddressHere'));
      return;
    }
    if (this.skipped(target.url)) {
      new Notice(t('notice.onSkipList'));
      return;
    }
    const title = await this.fetchTitle(target.url);
    if (!title) {
      new Notice(t('notice.noTitle'));
      return;
    }
    // The note or the line may have changed while the page loaded; only edit if the same link is still there.
    if (info.file?.path !== path) return;
    const now = findTargetInLine(editor.getLine(cursor.line), target.from);
    if (!now || now.url !== target.url) return;
    editor.transaction({
      changes: [
        {
          from: { line: cursor.line, ch: now.from },
          to: { line: cursor.line, ch: now.to },
          text: markdownLink(title, target.url),
        },
      ],
    });
  }
}

class LinkTitleSettingTab extends PluginSettingTab {
  constructor(
    app: App,
    private readonly plugin: LinkTitleOnPastePlugin,
  ) {
    super(app, plugin);
  }

  /**
   * The settings, described rather than drawn. Obsidian 1.13 and later
   * renders this itself and indexes it for the settings search. Older
   * versions ignore it and call `display()`.
   */
  getSettingDefinitions(): SettingDefinitionItem[] {
    return [
      { ...TEXT.titleOnPaste, control: { type: 'toggle', key: 'titleOnPaste', defaultValue: DEFAULT_SETTINGS.titleOnPaste } },
      {
        ...TEXT.skipDomains,
        control: { type: 'textarea', key: 'skipDomains', rows: 4, placeholder: 'example.com', defaultValue: DEFAULT_SETTINGS.skipDomains },
      },
      ...(moreDefinitions() as SettingDefinitionItem[]),
    ];
  }

  getControlValue(key: string): unknown {
    return (this.plugin.settings as unknown as Record<string, unknown>)[key];
  }

  async setControlValue(key: string, value: unknown): Promise<void> {
    Object.assign(this.plugin.settings, { [key]: value });
    await this.plugin.saveSettings();
  }

  /** The pre-1.13 rendering, from the same text. Obsidian skips it once `getSettingDefinitions()` returns anything. */
  display(): void {
    const { containerEl } = this;
    containerEl.empty();

    new Setting(containerEl)
      .setName(TEXT.titleOnPaste.name)
      .setDesc(TEXT.titleOnPaste.desc)
      .addToggle((tg) => tg.setValue(this.plugin.settings.titleOnPaste).onChange((v) => this.setControlValue('titleOnPaste', v)));

    new Setting(containerEl)
      .setName(TEXT.skipDomains.name)
      .setDesc(TEXT.skipDomains.desc)
      .addTextArea((ta) =>
        ta
          .setPlaceholder('example.com')
          .setValue(this.plugin.settings.skipDomains)
          .onChange((v) => this.setControlValue('skipDomains', v)),
      );
    renderMore(this.containerEl, (el) => new Setting(el));
  }
}
