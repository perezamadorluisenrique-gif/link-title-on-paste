import type { Messages } from '../i18n.ts';

const ptBR: Messages = {
  'command.pasteWithTitle': 'Colar URL com título',
  'command.fetchTitle': 'Buscar o título do link atual',
  'command.addTitles': 'Adicionar títulos aos links desta nota ou seleção',

  'notice.cancelled': 'Busca de títulos cancelada.',
  'notice.noneFound': 'Nenhum endereço web solto encontrado.',
  'notice.allSkipped': 'Todos os endereços aqui são ignorados ou privados.',
  'notice.progress': 'Buscando títulos: {done} de {total}',
  'notice.noClipboard': 'Não foi possível ler a área de transferência.',
  'notice.notAnAddress': 'A área de transferência não contém um único endereço web.',
  'notice.noAddressHere': 'Não há endereço web aqui.',
  'notice.onSkipList': 'Este endereço está na lista de ignorados ou não é uma página web pública.',
  'notice.noTitle': 'Não foi possível encontrar um título para esta página.',
  'summary.added.one': '1 título adicionado.',
  'summary.added.other': '{count} títulos adicionados.',
  'summary.addedLeft.one': '1 título adicionado, {left} deixados como estavam.',
  'summary.addedLeft.other': '{count} títulos adicionados, {left} deixados como estavam.',

  'setting.titleOnPaste.name': 'Buscar o título ao colar um endereço web',
  'setting.titleOnPaste.desc': 'Ao colar um endereço sozinho, o plugin solicita essa página para ler o título. O endereço é enviado ao site. Desative para usar apenas os comandos.',
  'setting.skipDomains.name': 'Domínios ignorados',
  'setting.skipDomains.desc': 'Um domínio por linha. Esses sites e seus subdomínios nunca são solicitados. Endereços locais e privados são sempre ignorados.',
};

export default ptBR;
