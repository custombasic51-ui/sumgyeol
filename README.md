# 숨결 · 자체 주소로 올리기 (GitHub Pages)

## 1. 사이트 올리기 (10분)
1. github.com 로그인 → 오른쪽 위 **+** → **New repository**
2. 이름 `sumgyeol`, **Public** 선택 → Create repository
3. **uploading an existing file** 클릭 → 이 폴더의 파일을 전부 끌어다 놓기 → Commit changes
   (README.md, database.rules.json도 같이 올려도 괜찮아요)
4. 저장소 **Settings → Pages** → Source: **Deploy from a branch**, Branch: **main / (root)** → Save
5. 1~2분 뒤 `https://내아이디.github.io/sumgyeol/` 로 열려요. 로그인 없이 누구나 열 수 있어요.

## 2. 공유 미리보기 맞추기 (카톡·인스타 링크 썸네일)
- 주소는 `custombasic51-ui.github.io/sumgyeol`로 이미 맞춰뒀어요. 저장소 이름을 sumgyeol이 아닌 다른 이름으로 만들면 index.html과 config.js의 주소를 같이 바꿔주세요
- `config.js`의 `siteUrl`에 내 주소 넣기 (방 링크·1분 쉼표 링크에 쓰여요)

## 3. Firebase 연결 (실시간 인원 · 같이 앉기 · 의견 모으기)
1. console.firebase.google.com → 프로젝트 추가 (이름 예: sumgyeol, 애널리틱스는 꺼도 됨)
2. **Build → Authentication → 시작하기 → 로그인 방법 → 익명** 사용 설정
3. **Build → Realtime Database → 데이터베이스 만들기** → 위치 **asia-southeast1(싱가포르)** → 잠금 모드
4. Realtime Database **규칙** 탭 → `database.rules.json` 내용을 붙여넣고 게시
5. **프로젝트 설정 → 일반 → 내 앱 → 웹(</>)** 추가 → 나오는 설정값을 `config.js`의 `firebase` 칸에 옮겨 적기
   (`databaseURL`이 안 보이면 Realtime Database 화면 위쪽 주소를 복사)
6. **Authentication → 설정 → 승인된 도메인**에 `내아이디.github.io` 추가
7. 받은 의견은 Realtime Database 데이터 탭의 `feedback`에서 볼 수 있어요.

## 4. 협찬(광고) 켜기
`config.js`의 `sponsor.name`에 브랜드 이름을 넣으면 켜져요. 숨 고르는 중에는 절대 보이지 않아요.
- 입구 한 줄: "오늘의 숨결은 ○○과 함께해요"
- 끝 카드 맨 아래 작은 글씨: "with ○○"
- 협찬 공간 하나 (공간 목록에 '협찬' 표시)

## 5. 고친 뒤 다시 올릴 때
파일을 새로 올리고, `sw.js`의 `sumgyeol-v1` 숫자를 하나 올려주세요 (예: v2). 그래야 이미 열어본 사람에게도 새 버전이 보여요.

싱잉볼 녹음: Joseph Sardin, BigSoundBank (CC0) · 글꼴: Gowun Dodum (OFL)
