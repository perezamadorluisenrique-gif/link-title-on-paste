import type { Messages } from '../i18n.ts';

const ja: Messages = {
  'command.pasteWithTitle': 'タイトル付きで URL を貼り付け',
  'command.fetchTitle': '現在のリンクのタイトルを取得',
  'command.addTitles': 'このノートまたは選択範囲のリンクにタイトルを追加',

  'notice.cancelled': 'タイトルの取得をキャンセルしました。',
  'notice.noneFound': '単独の Web アドレスが見つかりませんでした。',
  'notice.allSkipped': 'ここにあるアドレスはすべてスキップ対象かプライベートです。',
  'notice.progress': 'タイトルを取得中: {done} / {total}',
  'notice.noClipboard': 'クリップボードを読み取れませんでした。',
  'notice.notAnAddress': 'クリップボードの内容が単一の Web アドレスではありません。',
  'notice.noAddressHere': 'ここに Web アドレスはありません。',
  'notice.onSkipList': 'このアドレスはスキップリストにあるか、公開 Web ページではありません。',
  'notice.noTitle': 'このページのタイトルが見つかりませんでした。',
  'summary.added.one': 'タイトルを 1 件追加しました。',
  'summary.added.other': 'タイトルを {count} 件追加しました。',
  'summary.addedLeft.one': 'タイトルを 1 件追加しました。{left} 件はそのままです。',
  'summary.addedLeft.other': 'タイトルを {count} 件追加しました。{left} 件はそのままです。',

  'setting.titleOnPaste.name': 'Web アドレスの貼り付け時にタイトルを取得',
  'setting.titleOnPaste.desc': 'アドレスだけを貼り付けると、プラグインがそのページにアクセスしてタイトルを読み取ります。アドレスはそのサイトに送信されます。オフにするとコマンドだけが使えます。',
  'setting.skipDomains.name': 'スキップするドメイン',
  'setting.skipDomains.desc': '1 行に 1 ドメイン。これらのサイトとそのサブドメインには決してアクセスしません。ローカルとプライベートのアドレスは常にスキップされます。',
};

export default ja;
