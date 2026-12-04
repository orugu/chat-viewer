/** Where the whole history lives; the app shows only what is new. */
export const CHANGELOG_URL = "https://github.com/presiti/chat-viewer-releases/blob/main/CHANGELOG.md";
export const RELEASES_URL = "https://github.com/presiti/chat-viewer-releases/releases";

/**
 * The last few releases, newest first: the update popup shows the ones the user skipped (up to 3) and the 정보
 * page shows the running version's entry. Full history: CHANGELOG.md in this repo (copied to the releases repo and
 * each release's notes). With every release add the entry here *and* in CHANGELOG.md, then drop the oldest here.
 */
export const CHANGELOG: { version: string; date: string; items: string[] }[] = [
  { version: "0.2.4", date: "2026-12-04", items: [
    "내 공간은 다이렉트 메시지에 그대로 두고, 정렬·맨 위 고정·즐겨찾기는 다른 대화방과 똑같이 동작합니다 (항상 맨 위에 붙어 있던 동작 제거)",
  ] },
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
];
