// 숨결 설정 파일 — 이 파일만 고치면 돼요.
window.SUMGYEOL_CONFIG = {
  // 내 사이트 주소 (예: https://moo.github.io/sumgyeol/) — 방 링크·1분 쉼표 링크에 쓰여요
  siteUrl: 'https://custombasic51-ui.github.io/sumgyeol/',

  // Firebase 웹 앱 설정을 붙여넣으면 실시간 인원·같이 앉기·의견 모으기가 켜져요.
  // 비워두면 혼자 쓰는 기능만 작동해요.
  firebase: {
    apiKey: 'AIzaSyCeV6QHdXkZ6UXY52KZhfrlx9PfsSFsigk',
    authDomain: 'sumgyeol-8791d.firebaseapp.com',
    databaseURL: 'https://sumgyeol-8791d-default-rtdb.asia-southeast1.firebasedatabase.app',
    projectId: 'sumgyeol-8791d',
    appId: '1:1029570873307:web:69c03df3f410131c4849fe'
  },

  // 광고(협찬). 이름을 비워두면 아무것도 보이지 않아요.
  // 숨 고르는 중에는 어떤 경우에도 보이지 않아요. 입구 한 줄, 끝 카드 한 줄, 협찬 공간 하나만.
  sponsor: {
    name: '',               // 예: '러닝랩'
    url: '',                // 입구 문구에 걸 링크 (선택)
    gate: true,             // 입구에 "오늘의 숨결은 ○○과 함께해요"
    card: true,             // 끝 카드 아래 "with ○○"
    space: { name: '', scene: 'sea' }  // 협찬 공간 이름과 배경(dawn, rain, snow, sea, bamboo, night)
  },

  // 제휴·광고 문의 연락처 (선택, 페이지 맨 아래에 작게 표시)
  contact: 'taewook1008@hanmail.net'
};
