import type { Messages } from '../i18n.ts';

const zh: Messages = {
  'command.pasteWithTitle': '粘贴带标题的网址',
  'command.fetchTitle': '获取当前链接的标题',
  'command.addTitles': '为本笔记或所选内容中的链接添加标题',

  'notice.cancelled': '已取消获取标题。',
  'notice.noneFound': '未找到单独的网址。',
  'notice.allSkipped': '这里的所有网址都被跳过或属于私有地址。',
  'notice.progress': '正在获取标题：{done} / {total}',
  'notice.noClipboard': '无法读取剪贴板。',
  'notice.notAnAddress': '剪贴板中不是单个网址。',
  'notice.noAddressHere': '这里没有网址。',
  'notice.onSkipList': '此网址在跳过列表中，或不是公开网页。',
  'notice.noTitle': '找不到此页面的标题。',
  'summary.added.one': '已添加 1 个标题。',
  'summary.added.other': '已添加 {count} 个标题。',
  'summary.addedLeft.one': '已添加 1 个标题，{left} 个保持原样。',
  'summary.addedLeft.other': '已添加 {count} 个标题，{left} 个保持原样。',

  'setting.titleOnPaste.name': '粘贴网址时获取标题',
  'setting.titleOnPaste.desc': '粘贴单独的网址时，插件会请求该页面以读取其标题，网址会发送给该网站。关闭后只使用命令。',
  'setting.skipDomains.name': '跳过的域名',
  'setting.skipDomains.desc': '每行一个域名。这些网站及其子域名永远不会被请求。本地和私有地址始终被跳过。',
};

export default zh;
