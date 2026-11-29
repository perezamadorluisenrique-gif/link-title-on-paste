import type { Messages } from '../i18n.ts';

const de: Messages = {
  'command.pasteWithTitle': 'URL mit Titel einfügen',
  'command.fetchTitle': 'Titel für den aktuellen Link abrufen',
  'command.addTitles': 'Titel zu den Links in dieser Notiz oder Auswahl hinzufügen',

  'notice.cancelled': 'Abruf der Titel abgebrochen.',
  'notice.noneFound': 'Keine einzelnen Webadressen gefunden.',
  'notice.allSkipped': 'Alle Adressen hier werden übersprungen oder sind privat.',
  'notice.progress': 'Titel werden abgerufen: {done} von {total}',
  'notice.noClipboard': 'Die Zwischenablage konnte nicht gelesen werden.',
  'notice.notAnAddress': 'Die Zwischenablage enthält nicht genau eine Webadresse.',
  'notice.noAddressHere': 'Hier ist keine Webadresse.',
  'notice.onSkipList': 'Diese Adresse steht auf der Überspringen-Liste oder ist keine öffentliche Webseite.',
  'notice.noTitle': 'Für diese Seite wurde kein Titel gefunden.',
  'summary.added.one': '1 Titel hinzugefügt.',
  'summary.added.other': '{count} Titel hinzugefügt.',
  'summary.addedLeft.one': '1 Titel hinzugefügt, {left} unverändert gelassen.',
  'summary.addedLeft.other': '{count} Titel hinzugefügt, {left} unverändert gelassen.',

  'setting.titleOnPaste.name': 'Titel beim Einfügen einer Webadresse abrufen',
  'setting.titleOnPaste.desc': 'Wenn du eine einzelne Adresse einfügst, ruft das Plugin diese Seite ab, um ihren Titel zu lesen. Die Adresse wird an die Website gesendet. Schalte dies aus, um nur die Befehle zu nutzen.',
  'setting.skipDomains.name': 'Übersprungene Domains',
  'setting.skipDomains.desc': 'Eine Domain pro Zeile. Diese Websites und ihre Subdomains werden nie abgerufen. Lokale und private Adressen werden immer übersprungen.',
};

export default de;
