import type { Messages } from '../i18n.ts';

const ru: Messages = {
  'command.pasteWithTitle': 'Вставить URL с заголовком',
  'command.fetchTitle': 'Получить заголовок текущей ссылки',
  'command.addTitles': 'Добавить заголовки к ссылкам в этой заметке или выделении',

  'notice.cancelled': 'Получение заголовков отменено.',
  'notice.noneFound': 'Отдельные веб-адреса не найдены.',
  'notice.allSkipped': 'Все адреса здесь пропускаются или являются приватными.',
  'notice.progress': 'Получение заголовков: {done} из {total}',
  'notice.noClipboard': 'Не удалось прочитать буфер обмена.',
  'notice.notAnAddress': 'В буфере обмена не один веб-адрес.',
  'notice.noAddressHere': 'Здесь нет веб-адреса.',
  'notice.onSkipList': 'Этот адрес в списке пропускаемых или не является публичной веб-страницей.',
  'notice.noTitle': 'Не удалось найти заголовок для этой страницы.',
  'summary.added.one': 'Добавлен 1 заголовок.',
  'summary.added.other': 'Добавлено заголовков: {count}.',
  'summary.addedLeft.one': 'Добавлен 1 заголовок, без изменений оставлено: {left}.',
  'summary.addedLeft.other': 'Добавлено заголовков: {count}, без изменений оставлено: {left}.',

  'setting.titleOnPaste.name': 'Получать заголовок при вставке веб-адреса',
  'setting.titleOnPaste.desc': 'Когда вы вставляете одиночный адрес, плагин запрашивает эту страницу, чтобы прочитать её заголовок. Адрес отправляется на сайт. Выключите, чтобы пользоваться только командами.',
  'setting.skipDomains.name': 'Пропускаемые домены',
  'setting.skipDomains.desc': 'Один домен на строку. Эти сайты и их поддомены никогда не запрашиваются. Локальные и приватные адреса пропускаются всегда.',
};

export default ru;
