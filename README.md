# Link Title on Paste

Paste a web address and, a moment later, it is a link with the page’s title.

[![Install free](https://raw.githubusercontent.com/perezamadorluisenrique-gif/link-title-on-paste/main/docs/install-free.svg)](https://obsidian.md/plugins?id=link-title-on-paste)

![A pasted Wikipedia address becomes a link with its title; then a list of bare addresses gets all its titles with one command](https://raw.githubusercontent.com/perezamadorluisenrique-gif/link-title-on-paste/main/docs/cover.gif)

**Start here:** just paste. There is nothing to set up, and **Ctrl+Z** gives you the bare address back. For a note full of old links, run **Add titles to the links in this note or selection**.

## Why this one

- **A whole note at once.** One command titles every bare link in a note or a selection, and one undo takes them all back.
- **It never gets in your way.** The address appears at once, you keep typing, and if a page has no title the address stays as it was.
- **Careful with private links.** `localhost` and home-network addresses are never requested, and you can list sites to skip.
- **Nobody in between.** Your device asks the page for its title directly. No other service sees your links.

Free and open source, on desktop and mobile.

By the same author: [35 more free plugins](https://perezamadorluisenrique-gif.github.io/catalog/) and [a small shop](https://plugins.bolsterfy.com/obsidian-plugins?ref=readme-top-link-title-on-paste).

## How it works

The address goes in at once, exactly as Obsidian would paste it. A moment later the plugin reads the page's title and turns the address into a link, `[Page title](https://…)`. If the page has no usable title, or cannot be reached, the address stays as it was. One **Undo** after the link appears gives you the bare address back.

## What it does and does not touch

It acts only when the whole clipboard is one web address and nothing is selected. It leaves things alone when:

- you have text selected (Obsidian turns your text into a link by itself);
- you paste inside a code block, inline code, a link, a `[[wikilink]]` or the properties block;
- the clipboard holds anything more than one address;
- you have several cursors.

If you keep typing while the title loads, the link still lands in the right place; if you deleted or edited the address, it is left alone.

## Commands

| Command | What it does |
|---|---|
| Paste URL with title | Pastes the address on the clipboard and adds its title. Handy on mobile, or when the automatic paste is off. |
| Fetch title for the current link | Turns the bare address under the cursor, or an empty link `[](https://…)`, into a titled link. A link that already has text is never changed. |
| Add titles to the links in this note or selection | Finds every bare web address in the selection, or in the whole note when nothing is selected, and turns each into a titled link. |

### Adding titles to a whole note

The pages are requested three at a time, with a notice showing progress ("Fetching titles: 4 of 12"). Nothing changes in the note until they are all done, and then every link is written at once, so one **Undo** puts all the bare addresses back. A final notice says how many titles were added and how many addresses were left as they were.

- Addresses that are already links, inside `[[wikilinks]]`, code (inline or fenced), the properties block, HTML tags or comments are left alone, and so are your **Skipped domains** and private addresses. An address in `<angle brackets>` is treated as a bare one.
- An address that has no usable title, or cannot be reached, stays as it was.
- If you edit an address while the titles load, that one is skipped. Text you type elsewhere does not matter.
- Run the command again while it is working to cancel it. Nothing is written.

No default hotkeys; assign your own in **Settings → Hotkeys**.

## Settings

| Setting | Default | What it does |
|---|---|---|
| Fetch the title when pasting a web address | on | Read the page when you paste a lone address. |
| Skipped domains | none | One per line. These sites and their subdomains are never requested. |

## Notes

- The title is the page's `<title>`, falling back to its `og:title` and `twitter:title`. HTML entities are decoded, whitespace is collapsed and brackets are escaped.
- Pages that are not HTML (images, PDFs) and titles that only repeat the address are skipped.
- Redirects are followed by Obsidian's request layer, so a public address that redirects to a private one is not stopped, and pages are read as UTF-8 whatever their declared charset.
- If the title arrives within about half a second, Obsidian groups it with the paste into one undo step.

## Network use

**This plugin sends web requests.** To read a title it requests the page you pasted, from your device, with Obsidian's `requestUrl`. The site you paste sees that request, and nothing is sent anywhere else: no analytics, no third-party service. Only the first 300 KB of the page is read, and only `http` and `https` addresses are requested.

- Local and private addresses (`localhost`, `192.168.x.x`, `10.x.x.x`, `.local`…) are **never** requested.
- Add sites to **Skipped domains** and they, and their subdomains, are never requested either.
- Turn off **Fetch the title when pasting a web address** to use only the commands below.

## More plugins by Siulved54

Free, like this one:

- **[URL Cards](https://obsidian.md/plugins?id=url-cards)**: Shows web addresses as cards with title, description and image, and reads existing cardlink blocks.
- **[Spreadsheet to Table](https://obsidian.md/plugins?id=spreadsheet-to-table)**: Paste cells from Excel or Google Sheets as a Markdown table with a real header, insert CSV files, and copy tables back out.
- **[Update Radar](https://obsidian.md/plugins?id=update-radar)**: Checks your installed community plugins for updates in the background, shows what changed, and flags the ones that look abandoned.

[All 36 free plugins, with demos](https://perezamadorluisenrique-gif.github.io/catalog/)

### The shop

[![Visit the shop](https://raw.githubusercontent.com/perezamadorluisenrique-gif/link-title-on-paste/main/docs/shop.svg)](https://plugins.bolsterfy.com/obsidian-plugins?ref=readme-link-title-on-paste)

Link Title on Paste is free and complete: it has no paid version. The shop sells optional extras for some of my other plugins, one payment each, no subscription. [Book Studio Pro](https://plugins.bolsterfy.com/plugins/book-studio-pro?ref=readme-link-title-on-paste) lays out a book ready to print, [Update Radar Pro](https://plugins.bolsterfy.com/plugins/update-radar-pro?ref=readme-link-title-on-paste) takes your plugins back to a day that worked, and there are ready-made vaults for [a book](https://plugins.bolsterfy.com/plugins/kdp-book-vault?ref=readme-link-title-on-paste) or [a thesis](https://plugins.bolsterfy.com/plugins/thesis-report-vault?ref=readme-link-title-on-paste).

The settings tab ends with a short version of this list. It is fixed text: it loads nothing and sends nothing.

Follow new plugins and updates on X: [@luenpereza](https://x.com/luenpereza)

## Languages

**Interface languages:** English, 简体中文, 日本語, 한국어, Español, Deutsch, Français, Português (Brasil) and Русский, following Obsidian's language setting. A translation that reads wrong? [Open an issue](https://github.com/perezamadorluisenrique-gif/link-title-on-paste/issues/new/choose) with the text and what it should say.

## Installation

In Obsidian, open **Settings → Community plugins → Browse** and search for "Link Title on Paste".
