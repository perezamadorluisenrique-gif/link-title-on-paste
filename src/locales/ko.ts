import type { Messages } from '../i18n.ts';

const ko: Messages = {
  'command.pasteWithTitle': '제목과 함께 URL 붙여넣기',
  'command.fetchTitle': '현재 링크의 제목 가져오기',
  'command.addTitles': '이 노트 또는 선택 영역의 링크에 제목 추가',

  'notice.cancelled': '제목 가져오기를 취소했습니다.',
  'notice.noneFound': '단독 웹 주소를 찾지 못했습니다.',
  'notice.allSkipped': '여기 있는 주소는 모두 건너뛰거나 비공개입니다.',
  'notice.progress': '제목 가져오는 중: {done}/{total}',
  'notice.noClipboard': '클립보드를 읽을 수 없습니다.',
  'notice.notAnAddress': '클립보드에 웹 주소가 하나만 있지 않습니다.',
  'notice.noAddressHere': '여기에는 웹 주소가 없습니다.',
  'notice.onSkipList': '이 주소는 건너뛰기 목록에 있거나 공개 웹 페이지가 아닙니다.',
  'notice.noTitle': '이 페이지의 제목을 찾지 못했습니다.',
  'summary.added.one': '제목 1개를 추가했습니다.',
  'summary.added.other': '제목 {count}개를 추가했습니다.',
  'summary.addedLeft.one': '제목 1개를 추가했고 {left}개는 그대로 두었습니다.',
  'summary.addedLeft.other': '제목 {count}개를 추가했고 {left}개는 그대로 두었습니다.',

  'setting.titleOnPaste.name': '웹 주소를 붙여넣을 때 제목 가져오기',
  'setting.titleOnPaste.desc': '주소만 붙여넣으면 플러그인이 해당 페이지에 요청해 제목을 읽습니다. 주소는 그 사이트로 전송됩니다. 끄면 명령만 사용합니다.',
  'setting.skipDomains.name': '건너뛸 도메인',
  'setting.skipDomains.desc': '한 줄에 도메인 하나. 이 사이트와 하위 도메인에는 절대 요청하지 않습니다. 로컬 및 비공개 주소는 항상 건너뜁니다.',
};

export default ko;
