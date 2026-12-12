# Fermata Android 앱 출시 계획

## 방식: TWA (Trusted Web Activity)

`hejolive.live` 웹앱(PWA)을 크롬 엔진으로 전체 화면에 띄우는 **얇은 안드로이드 껍데기**입니다.

| 항목 | 내용 |
| :--- | :--- |
| 앱 업데이트 | 웹에 배포(`main` push)하면 앱에도 **즉시 반영**됩니다. 스토어 재심사는 필요 없습니다. |
| Google 로그인 | 웹과 똑같이 동작합니다. (Capacitor 같은 WebView 방식은 Google이 로그인을 차단해서 네이티브 로그인 플러그인으로 새로 만들어야 합니다.) |
| 카카오 지도 | 등록된 도메인(hejolive.live)에서 그대로 열리므로 추가 설정이 없습니다. |
| 위치 권한 | 안드로이드 위치 권한으로 연결됩니다 (`locationDelegation`). |
| 스토어 재업로드가 필요한 경우 | 앱 이름·아이콘·패키지 설정을 바꿀 때만 |

- 패키지명: **`live.hejolive.fermata`** (한 번 올리면 영구히 못 바꿉니다)
- Android 프로젝트: `android/` (Bubblewrap으로 생성)
- 도메인 소유 증명: `public/.well-known/assetlinks.json` → `https://hejolive.live/.well-known/assetlinks.json`

---

## 0단계 — 서명 키 백업 (지금 바로)

업로드 키는 저장소 **밖**에 만들어 두었습니다.

```
~/.local/share/fermata-android/keys/fermata-upload.jks       ← 업로드 키
~/.local/share/fermata-android/keys/keystore-password.txt   ← 비밀번호
```

- 두 파일을 비밀번호 관리자나 개인 클라우드에 **백업**하세요. git에는 절대 올리지 마세요(`.gitignore` 처리 완료).
- Play 앱 서명을 쓰기 때문에, 이 키를 잃어버려도 Play Console에서 업로드 키 재설정을 요청할 수 있습니다. 다만 며칠이 걸립니다.

## 1단계 — 출시 전 서버 작업 (코드 밖, 계정 권한 필요)

1. **Gemini API 키 교체 (필수)** — 예전 키가 공개 저장소의 git 기록에 남아 있습니다.
   Google AI Studio에서 기존 키를 삭제하고 새 키를 발급한 뒤 Worker에 등록하세요.
   ```
   cd worker && npx wrangler secret put GEMINI_API_KEY
   ```
2. **Worker 재배포** — `/summarize` 요청 속도 제한과 입력 제한이 추가되었습니다.
   ```
   cd worker && npx wrangler deploy
   ```
3. **Firestore 보안 규칙 배포** — Firebase 콘솔 > Firestore > 규칙에 `firestore.rules` 내용을 붙여넣고 게시합니다.
4. **GitHub Pages "Enforce HTTPS" 켜기** — 저장소 Settings > Pages. 지금은 `http://` 접속이 https로 넘어가지 않습니다.
5. **운영 DB의 데모 데이터 삭제** — `main`이 배포된 뒤 관리자 계정으로 `admin.html`에 접속해 **[데모 데이터 삭제]**를 누릅니다.
6. **Firebase Auth 승인 도메인** — Authentication > 설정 > 승인된 도메인에 `hejolive.live`가 있는지 확인합니다.

## 2단계 — 앱 빌드

```
./android/build-release.sh
```
- 처음 실행할 때 Android SDK 라이선스 동의 화면이 나옵니다. 내용을 확인하고 `y`를 입력하세요.
- 결과물: `android/app-release-signed.aab`

## 3단계 — Play Console 등록

1. **앱 만들기** — 이름 `Fermata - 우리 동네 AI 안전 지도`, 언어 한국어, 앱, 무료.
2. **앱 콘텐츠** — `PLAY_STORE_GUIDE.md`를 보고 개인정보처리방침 URL, 데이터 보안, 콘텐츠 등급, 타겟 연령(만 14세 이상 권장), 광고 없음을 입력합니다.
3. **스토어 등록정보** — 설명, 아이콘, 그래픽 이미지, 스크린샷을 올립니다 (`store-assets/`).
4. **비공개 테스트 트랙**에 `.aab`를 업로드합니다.
5. ⚠️ **개인 개발자 계정 조건**: 프로덕션(정식 출시)을 신청하려면 비공개 테스트에서 **테스터 12명 이상이 14일 연속** 참여해야 합니다. 팀원, 친구, 가족의 Gmail을 테스터로 등록하세요.

## 4단계 — assetlinks에 Play 서명 키 추가 (중요)

Play가 앱을 자기 키로 다시 서명하기 때문에, 첫 업로드 후 지문을 하나 더 등록해야 합니다.
이 작업을 안 하면 **스토어에서 받은 앱 상단에 주소창이 보입니다.**

1. Play Console > 테스트 및 출시 > 설정 > **앱 서명**에서 "앱 서명 키 인증서"의 **SHA-256**을 복사합니다.
2. `public/.well-known/assetlinks.json`의 `sha256_cert_fingerprints` 배열에 추가합니다. 기존 업로드 키 지문도 그대로 둡니다.
3. `main`에 push해서 배포합니다. 앱을 다시 올릴 필요는 없습니다.

## 버전 올리기 (앱을 다시 올릴 때만)

`android/app/build.gradle`의 `versionCode`를 1씩 올리고, `versionName`을 바꾼 뒤 빌드합니다.
웹 기능 수정은 앱을 다시 올릴 필요가 없습니다.
