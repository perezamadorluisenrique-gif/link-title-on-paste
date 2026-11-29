import type { Messages } from '../i18n.ts';

const es: Messages = {
  'command.pasteWithTitle': 'Pegar URL con título',
  'command.fetchTitle': 'Obtener el título del enlace actual',
  'command.addTitles': 'Añadir títulos a los enlaces de esta nota o selección',

  'notice.cancelled': 'Se canceló la obtención de títulos.',
  'notice.noneFound': 'No se encontraron direcciones web sueltas.',
  'notice.allSkipped': 'Todas las direcciones de aquí están omitidas o son privadas.',
  'notice.progress': 'Obteniendo títulos: {done} de {total}',
  'notice.noClipboard': 'No se pudo leer el portapapeles.',
  'notice.notAnAddress': 'El portapapeles no contiene una única dirección web.',
  'notice.noAddressHere': 'Aquí no hay ninguna dirección web.',
  'notice.onSkipList': 'Esta dirección está en la lista de omitidas o no es una página web pública.',
  'notice.noTitle': 'No se pudo encontrar un título para esta página.',
  'summary.added.one': 'Se añadió 1 título.',
  'summary.added.other': 'Se añadieron {count} títulos.',
  'summary.addedLeft.one': 'Se añadió 1 título; {left} se dejaron como estaban.',
  'summary.addedLeft.other': 'Se añadieron {count} títulos; {left} se dejaron como estaban.',

  'setting.titleOnPaste.name': 'Obtener el título al pegar una dirección web',
  'setting.titleOnPaste.desc': 'Cuando pegas una dirección sola, el complemento solicita esa página para leer su título. La dirección se envía al sitio. Desactívalo para usar solo los comandos.',
  'setting.skipDomains.name': 'Dominios omitidos',
  'setting.skipDomains.desc': 'Un dominio por línea. Estos sitios y sus subdominios nunca se solicitan. Las direcciones locales y privadas siempre se omiten.',
};

export default es;
