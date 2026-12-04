#!/bin/sh
# 맥(Apple Silicon)·윈도우 설치 파일을 서명해 빌드하고 release/ 에 latest.json 과 함께 모은다. 게시는 하지 않는다.
# 사용법: scripts/build-release.sh   (버전은 tauri.conf.json, 변경 내역은 CHANGELOG.md 의 해당 버전 항목)
set -eu
cd "$(dirname "$0")/.."
export PATH="$HOME/.cargo/bin:$PATH"
TAURI_SIGNING_PRIVATE_KEY="$(cat "$HOME/.tauri/chat-viewer.key")"
export TAURI_SIGNING_PRIVATE_KEY TAURI_SIGNING_PRIVATE_KEY_PASSWORD=""
VERSION=$(python3 -c "import json;print(json.load(open('src-tauri/tauri.conf.json'))['version'])")
NOTES=$(awk -v v="$VERSION" '/^## /{f=($2==v);next} f&&/^- /' CHANGELOG.md)
[ -n "$NOTES" ] || { echo "CHANGELOG.md 에 $VERSION 항목이 없습니다" >&2; exit 1; }

pnpm install --frozen-lockfile
# DMG 만들기는 임시 디스크 이미지를 분리하지 못해("리소스 사용 중") 가끔 실패한다. 남은 이미지를 정리하고 한 번 더 시도한다.
detach_leftover() {
  hdiutil info | awk -v root="$PWD/src-tauri/target" '/^image-path/{f=index($0,root)>0} f&&/^\/dev\/disk[0-9]+[ \t]/{print $1; f=0}' | while read -r disk; do hdiutil detach -force "$disk" || true; done
  rm -f src-tauri/target/release/bundle/macos/rw.*.dmg
}
detach_leftover
pnpm tauri build || { sleep 5; detach_leftover; pnpm tauri build; }
pnpm tauri build --runner cargo-xwin --target x86_64-pc-windows-msvc

rm -rf release
scripts/make-latest-json.sh "https://github.com/presiti/chat-viewer-releases/releases/download/v$VERSION" "$NOTES"
cp "src-tauri/target/release/bundle/dmg/Chat Viewer_${VERSION}_aarch64.dmg" "release/Chat.Viewer_${VERSION}_aarch64.dmg"
ls -l release
