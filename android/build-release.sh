#!/usr/bin/env bash
# Fermata Android(TWA) 릴리스 빌드 → Play Console 업로드용 서명된 .aab 생성
#
# 사용법:  ./android/build-release.sh
#
# 필요한 것 (기본 위치, 환경변수로 바꿀 수 있음):
#   JDK 17         FERMATA_JDK       (기본: ~/.local/share/fermata-android/jdk-17*)
#   Android SDK    ANDROID_HOME      (기본: ~/.local/share/fermata-android/sdk)
#   업로드 키      FERMATA_KEYSTORE  (기본: ~/.local/share/fermata-android/keys/fermata-upload.jks)
#   키 비밀번호    FERMATA_KEYSTORE_PASSWORD 또는 키 옆의 keystore-password.txt
#
# 처음 한 번은 Android SDK 라이선스 동의 화면이 나옵니다. 내용을 읽고 y 로 동의하세요.
set -euo pipefail

HERE="$(cd "$(dirname "$0")" && pwd)"
BASE="$HOME/.local/share/fermata-android"
export JAVA_HOME="${FERMATA_JDK:-$(ls -d "$BASE"/jdk-17* 2>/dev/null | head -1)}"
export ANDROID_HOME="${ANDROID_HOME:-$BASE/sdk}"
KEYSTORE="${FERMATA_KEYSTORE:-$BASE/keys/fermata-upload.jks}"
PASSWORD="${FERMATA_KEYSTORE_PASSWORD:-$(cat "$(dirname "$KEYSTORE")/keystore-password.txt" 2>/dev/null || true)}"

[ -x "$JAVA_HOME/bin/java" ] || { echo "JDK 17 을 찾지 못했습니다: $JAVA_HOME"; exit 1; }
[ -f "$KEYSTORE" ] || { echo "업로드 키를 찾지 못했습니다: $KEYSTORE"; exit 1; }
[ -n "$PASSWORD" ] || { echo "키 비밀번호가 없습니다 (FERMATA_KEYSTORE_PASSWORD)"; exit 1; }

SDKMANAGER="$ANDROID_HOME/cmdline-tools/latest/bin/sdkmanager"
if [ ! -d "$ANDROID_HOME/platforms/android-36" ]; then
  echo "▶ Android SDK 라이선스 확인 (처음 한 번)"
  "$SDKMANAGER" --licenses
  "$SDKMANAGER" "platforms;android-36" "build-tools;36.0.0" "platform-tools"
fi

echo "sdk.dir=$ANDROID_HOME" > "$HERE/local.properties"

echo "▶ 릴리스 번들 빌드"
(cd "$HERE" && ./gradlew --no-daemon bundleRelease)

UNSIGNED="$HERE/app/build/outputs/bundle/release/app-release.aab"
OUT="$HERE/app-release-signed.aab"
cp "$UNSIGNED" "$OUT"

echo "▶ 업로드 키로 서명"
"$JAVA_HOME/bin/jarsigner" -sigalg SHA256withRSA -digestalg SHA-256 \
  -keystore "$KEYSTORE" -storepass "$PASSWORD" -keypass "$PASSWORD" \
  "$OUT" upload >/dev/null
"$JAVA_HOME/bin/jarsigner" -verify "$OUT" >/dev/null

VERSION=$(grep -E '"appVersionName"|"appVersionCode"' "$HERE/twa-manifest.json" | tr -d ' ,"' | paste -sd' ')
echo
echo "✅ 완료: $OUT"
echo "   ($VERSION) — Play Console > 테스트 > 비공개 테스트 > 새 버전 만들기 에 업로드하세요."
