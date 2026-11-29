// The source of the message keys and the fallback language. Every other file in
// this folder must have exactly these keys and the same {placeholders}; the
// build fails on a missing or extra key and `tests/i18n.test.ts` checks the rest.
// Not here: the `example.com` placeholder of the skip list.
const en = {
  // Commands
  'command.pasteWithTitle': 'Paste URL with title',
  'command.fetchTitle': 'Fetch title for the current link',
  'command.addTitles': 'Add titles to the links in this note or selection',

  // Notices
  'notice.cancelled': 'Fetching titles cancelled.',
  'notice.noneFound': 'No bare web addresses found.',
  'notice.allSkipped': 'All the addresses here are skipped or private.',
  'notice.progress': 'Fetching titles: {done} of {total}',
  'notice.noClipboard': 'Could not read the clipboard.',
  'notice.notAnAddress': 'The clipboard does not hold a single web address.',
  'notice.noAddressHere': 'No web address here.',
  'notice.onSkipList': 'This address is on the skip list or is not a public web page.',
  'notice.noTitle': 'Could not find a title for this page.',
  'summary.added.one': 'Added 1 title.',
  'summary.added.other': 'Added {count} titles.',
  'summary.addedLeft.one': 'Added 1 title, {left} left as they were.',
  'summary.addedLeft.other': 'Added {count} titles, {left} left as they were.',

  // Settings
  'setting.titleOnPaste.name': 'Fetch the title when pasting a web address',
  'setting.titleOnPaste.desc': 'When you paste a lone address, the plugin requests that page to read its title. The address is sent to the site. Turn this off to use only the commands.',
  'setting.skipDomains.name': 'Skipped domains',
  'setting.skipDomains.desc': 'One domain per line. These sites and their subdomains are never requested. Local and private addresses are always skipped.',
} as const;

export default en;
