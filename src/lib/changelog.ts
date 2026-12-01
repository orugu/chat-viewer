/** Where the whole history lives; the app shows only what is new. */
export const CHANGELOG_URL = "https://github.com/presiti/chat-viewer-releases/blob/main/CHANGELOG.md";
export const RELEASES_URL = "https://github.com/presiti/chat-viewer-releases/releases";

/**
 * The last few releases, newest first: the update popup shows the ones the user skipped (up to 3) and the 정보
 * page shows the running version's entry. Full history: CHANGELOG.md in this repo (copied to the releases repo and
 * each release's notes). With every release add the entry here *and* in CHANGELOG.md, then drop the oldest here.
 */
export const CHANGELOG: { version: string; date: string; items: string[] }[] = [
  { version: "0.2.3", date: "2026-12-01", items: [
    "메시지·댓글·사진 삭제, 채널 나가기·보관 등의 확인 창에서 답하기 전에 작업이 실행되던 문제 수정 (이제 확인을 눌러야 실행됩니다)",
    "[ 나 { 로 시작하는 메시지가 잘리던 문제 수정 (예: [1] 안건 정리가 [1]로 저장되던 현상)",
    "NAS가 잠시 바쁠 때 나던 전송 실패(서버 오류 코드 117)를 자동으로 다시 시도합니다 (중복 전송 없이)",
    "Markdown 문서 뷰어: .md 첨부를 \"문서로 보기\"로 표·체크박스·코드 블록·mermaid 도표까지 렌더링해 봅니다",
  ] },
  { version: "0.2.2", date: "2026-11-26", items: [
    "숫자·true·false·null·따옴표로 시작하는 메시지가 잘리던 문제 수정 (예: 172.10.22.179가 172.1로, 2026-11-25 회의가 2026으로 저장되던 현상)",
    "한글 입력 직후 Enter로 보낼 때 전송이 빠지거나 마지막 글자가 남던 경우를 더 단단하게 처리",
  ] },
  { version: "0.2.1", date: "2026-11-25", items: [
    "사진 여러 장 갤러리: 같은 사람이 연달아 보낸 사진을 격자로 묶어 보여 줍니다 (최대 9칸, 넘치면 +N)",
    "이미지 뷰어에서 ←/→로 채널의 이전·다음 이미지 탐색, 이미지를 새 창으로 열기",
    "정보 · 업데이트가 채팅 영역을 채우는 페이지로 바뀌었고 단축키 표와 이번 버전 새 기능이 들어 있습니다",
    "변경 내역 전체는 GitHub에서 봅니다 (앱 안에는 업데이트 팝업과 이번 버전 새 기능만)",
    "입력창 Home/End는 줄의 처음/끝, ⌘Home/End는 글 전체의 처음/끝 (Shift로 선택)",
    "붙여넣기는 서식 없이 글자만, 줄바꿈과 빈 줄은 유지",
    "한글 입력 중 Enter로 보낼 때 마지막 글자가 잘리던 문제 수정",
    "검색: Enter는 검색 실행, ↑↓ 선택 후 Enter로 이동, 결과 미리보기의 불필요한 여백 제거",
    "사이드바 검색어는 채널을 열거나 페이지를 옮기거나 창을 벗어나면 자동으로 지워지고, ✕ 버튼 추가",
    "1:1 대화 방 만들기 실패(400) 수정, 만들 수 없는 상대는 이유 표시",
    "채널 정보 패널: 채널명 클릭으로 열기, 입력해도 닫히지 않음, 좁은 창에서는 대화 위에 겹침",
    "채널 만들기에서 이름이 겹치면 이유를 알려 줍니다, 프로필 사진 제거 버튼 수정",
    "배포판에서는 우클릭 기본 메뉴(Inspect Element 등)가 뜨지 않습니다",
    "읽음 표시(안 읽은 사람 수): NAS 관리자가 읽음 상태 표시를 켜면 자동으로 동작합니다",
  ] },
];
