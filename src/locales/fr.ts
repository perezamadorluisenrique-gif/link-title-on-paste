import type { Messages } from '../i18n.ts';

const fr: Messages = {
  'command.pasteWithTitle': 'Coller l’URL avec son titre',
  'command.fetchTitle': 'Récupérer le titre du lien actuel',
  'command.addTitles': 'Ajouter les titres aux liens de cette note ou sélection',

  'notice.cancelled': 'Récupération des titres annulée.',
  'notice.noneFound': 'Aucune adresse web seule trouvée.',
  'notice.allSkipped': 'Toutes les adresses ici sont ignorées ou privées.',
  'notice.progress': 'Récupération des titres : {done} sur {total}',
  'notice.noClipboard': 'Impossible de lire le presse-papiers.',
  'notice.notAnAddress': 'Le presse-papiers ne contient pas une seule adresse web.',
  'notice.noAddressHere': 'Aucune adresse web ici.',
  'notice.onSkipList': 'Cette adresse est dans la liste d’exclusion ou n’est pas une page web publique.',
  'notice.noTitle': 'Impossible de trouver un titre pour cette page.',
  'summary.added.one': '1 titre ajouté.',
  'summary.added.other': '{count} titres ajoutés.',
  'summary.addedLeft.one': '1 titre ajouté, {left} laissés tels quels.',
  'summary.addedLeft.other': '{count} titres ajoutés, {left} laissés tels quels.',

  'setting.titleOnPaste.name': 'Récupérer le titre en collant une adresse web',
  'setting.titleOnPaste.desc': 'Quand vous collez une adresse seule, le plugin interroge cette page pour lire son titre. L’adresse est envoyée au site. Désactivez cette option pour n’utiliser que les commandes.',
  'setting.skipDomains.name': 'Domaines ignorés',
  'setting.skipDomains.desc': 'Un domaine par ligne. Ces sites et leurs sous-domaines ne sont jamais interrogés. Les adresses locales et privées sont toujours ignorées.',
};

export default fr;
