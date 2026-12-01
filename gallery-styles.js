'use strict';

// Use recorded components and individually identified examples. A close-up is
// attached only when it shows the selected style in that particular screenshot.
const styleSections = {
  '탐색과 레이아웃': [
    {id:'tabs', name:'하단 탭바', topic:'tabs', terms:/하단 탭바/, keywords:'탭 바 내비게이션 네비게이션 bottom navigation'},
    {id:'top-tabs', name:'상단 탭·세그먼트', terms:/세그먼트 탭|주제 탭|필터 탭|관리 탭|미리보기 탭|지역 탭/, include:['pairs-ux-tabs','feeld-1','simkung-3'], keywords:'탭 전환 tab'},
    {id:'home', name:'추천 홈', topic:'home', terms:/추천 카드|오늘의 카드/, include:['noondate-1','willu-1','bleet-1','breeze-1','pairs-1','loveletter-3'], keywords:'메인화면 메인 홈 피드'},
    {id:'card', name:'카드형 프로필', terms:/프로필 카드|단일 카드|추천 카드|사진 카드/, include:['noondate-1','amanda-2','kemit-1','coffee-hanjan-2','glam-3','lovetastic-1','loveletter-3','neorang-narang-2','okcupid-2'], keywords:'명함 스와이프 카드'},
    {id:'grid', name:'그리드형 목록', terms:/프로필 그리드|사진 그리드|참가자 격자|3열 그리드|^그리드$/, include:['eundabang-ux-home','tinder-ux-home'], focus:['badoo-1','diamatch-2','eundabang-ux-home','tinder-ux-home'], exclude:['taimi-1'], keywords:'격자 타일 바둑판 갤러리 여러 열'},
    {id:'list', name:'행·리스트형 목록', terms:/조건 목록|테마 목록|온라인 목록|근처 목록|목록 행|정보 목록|참가자 목록|조건 행|로고 목록/, focus:['loveletter-1','bleet-ux-home','eundabang-ux-picker'], include:['simkung-1'], keywords:'리스트 세로 목록 피드'},
    {id:'feed', name:'피드·스토리', focus:['bleet-ux-home'], include:['bleet-4','wippy-2','facebook-dating-1','haruharu-2'], keywords:'피드 게시물 스토리 세로 스크롤'},
    {id:'map', name:'지도·주변 탐색', terms:/지도|주변 탐색/, include:['noondate-3'], keywords:'거리 지역 근처 위치'}
  ],
  '버튼과 선택': [
    {id:'button', name:'관심·반응 버튼', topic:'button', terms:/관심 버튼|OK 버튼|하트|반응 버튼|원형 액션|대화 버튼|수락·거절/, include:['amanda-2','loveletter-3','boo-2','her-4','haruharu-2'], keywords:'좋아요 전송 하트 건너뛰기 CTA'},
    {id:'radio', name:'라디오 버튼', focus:['hinge-ux-single','fruitz-1'], terms:/라디오/, demo:'single', keywords:'동그라미 단일 선택 radio'},
    {id:'check', name:'체크박스·체크 목록', terms:/체크박스/, focus:['hinge-ux-multi','jeevansathi-2','lex-1'], demo:'multi', keywords:'체크 박스 복수 선택 checkbox'},
    {id:'chip', name:'선택 칩', terms:/선택 칩|선택 태그|복수 선택 칩|탐색 칩/, include:['inner-circle-1','pikabu-1'], keywords:'태그 필터 chip pill'},
    {id:'tile', name:'타일형 선택', terms:/아이콘 선택지/, include:['pairs-4','tapple-2','dil-mil-1'], focus:['tinder-1','tinder-ux-home','rutmbti-ux-mbti'], keywords:'그리드 타일 선택 버튼'},
    {id:'switch', name:'토글 스위치', terms:/토글/, keywords:'토글버튼 스위치 on off toggle'},
    {id:'single', name:'단일 선택', topic:'single', terms:/단일 선택|양자 선택|양자택일/, include:['neodap-1','rutmbti-ux-mbti','smitten-1','iris-1','turn-up-3'], keywords:'하나 고르기 택일'},
    {id:'multi', name:'복수 선택', topic:'multi', terms:/복수 선택|다중 선택|선택 개수/, include:['pikabu-1','yeoboya-1','breeze-2'], keywords:'다중 선택 여러 개'}
  ],
  '입력과 피커': [
    {id:'text', name:'텍스트 입력칸', terms:/직접 입력|메시지 입력|답장 입력|댓글 입력|입력창/, focus:['afting-ux-mbti','afting-ux-birthday','ibam-ux-birthday','daydear-ux-birthday','signalssum-ux-number'], keywords:'인풋 필드 텍스트필드 숫자 키보드 직접입력 text field'},
    {id:'dropdown', name:'드롭다운·셀렉트 박스', terms:/드롭다운/, focus:['chapter2-ux-number','chapter2-ux-birthday'], demo:'picker', keywords:'선택상자 선택박스 콤보박스 select box dropdown 셀렉트'},
    {id:'sheet', name:'바텀 시트', terms:/바텀시트|액션 시트|필터 시트/, include:['her-1'], focus:['hinge-ux-picker','omiai-2'], demo:'picker', keywords:'하단 시트 팝업 패널 bottom sheet'},
    {id:'wheel', name:'휠 피커', focus:['pairs-ux-mbti'], keywords:'돌리기 스크롤 휠 wheel picker'},
    {id:'picker', name:'선택 목록', topic:'picker', terms:/선택 행|지역 선택|도시 검색|선택 목록/, include:['coffee-hanjan-3','someday-1','facebook-dating-2'], keywords:'선택 박스 리스트 피커 picker'},
    {id:'range', name:'범위 슬라이더', topic:'range', terms:/범위 슬라이더/, keywords:'슬라이드 레인지 막대 드래그 손잡이 최대 최소 range slider'},
    {id:'mbti', name:'MBTI 입력·선택', topic:'mbti', keywords:'엠비티아이 성격 유형 16가지'},
    {id:'birthday', name:'생년월일·나이', topic:'birthday', include:['bambi-1'], keywords:'생일 출생연도 연령 날짜 date of birth'},
    {id:'number', name:'키·숫자 입력', topic:'number', focus:['daydear-ux-birthday','ibam-ux-birthday','afting-ux-birthday'], keywords:'숫자 키 몸무게 단위 센티미터 숫자 입력 number'}
  ],
  '프로필과 소통': [
    {id:'preview', name:'프로필 편집·미리보기', topic:'preview', terms:/프로필 수정|프로필 편집|미리보기|완성도|구역별 수정|프로필 연필/, include:['coffee-meets-bagel-1','feeld-3','feeld-4','eundabang-1'], keywords:'프로필 설정 작성 가입 편집 온보딩 마이페이지'},
    {id:'detail', name:'프로필 상세', terms:/프로필 헤더|사진 헤더/, include:['diamatch-3','coffee-meets-bagel-2','the-league-1','lex-2','taimi-3','tantan-2','eundabang-2','loveletter-2','clubtwenty-1','muzz-2','omiai-4','feeld-2','paktor-1','goodnight-1','muzz-1','match-2','pairs-3','tulip-4','goldspoon-1','yeoboya-2','haruharu-1','shaadi-2','thai-friendly-1','jswipe-1','willu-2','coffee-hanjan-2'], keywords:'프로필 보기 열람 상세'},
    {id:'photos', name:'사진 업로드·슬롯', topic:'photos', terms:/사진 슬롯|사진 편집|사진 추가/, include:['hinge-1'], keywords:'프로필 사진 등록 대표 이미지 업로드'},
    {id:'tags', name:'태그·칩', terms:/태그|성격 칩|관심사 칩|가치관 칩|프로필 스티커|관계 목적 칩|관계 목표 라벨/, keywords:'관심사 라벨 배지 키워드 pill tag'},
    {id:'answers', name:'자기소개·문답', topic:'answers', terms:/문답|자기소개|질문|자유 서술|서술형|인터뷰|익명 답변|소개글/, keywords:'프로필 소개 프롬프트 Q&A 인터뷰 질문 답변'},
    {id:'interests', name:'공통점·궁합', topic:'interests', terms:/공통|궁합|항목별 점수|응답 비교|음악 퀴즈|매칭률/, keywords:'공통 취미 취향 일치 관심사'},
    {id:'badge', name:'인증·상태 배지', terms:/인증 배지|인증 표시|인증 라벨|인증 아이콘|항목별 인증|출처 배지|접속 표시|신규 표시|온라인 표시|접속 상태/, include:['hinge-ux-tabs','loveletter-1'], keywords:'배지 뱃지 상태 라벨 알림 badge'},
    {id:'privacy', name:'인증·공개 설정', terms:/차단|인증$|인증 상태|인증 항목명|인증 설명|공개 범위|공개 체크박스|사진 공개|연락처 보호|매칭 제외|직장 제외|항목별 상태|셀피 인증/, include:['skypeople-2','grindr-1','tulip-4','haruharu-1'], keywords:'프라이버시 가리기 공개 비공개 안전 인증'},
    {id:'filters', name:'검색·추천 조건', terms:/조건|필터|지역 설정|근처 목록|나이 범위|주제별 추천|도시 검색|선호 조건|사진 선호도 필터|기준 목록/, include:['bleet-3','twinby-2','kemit-2','schmooze-1'], keywords:'필터 검색 추천 설정 선호 지역'},
    {id:'match', name:'매칭·연결 결과', terms:/매칭 상태|매칭 알림|매칭 확인|매치 상태|매치 안내|상호 관심|상호 선택|상호 연결|연결 상태|연락처 공개/, include:['willu-4','neodap-2','pikabu-3','nudge-2','happn-3','iris-2'], keywords:'매치 결과 알림 연결 호감 수락 완료'},
    {id:'chat', name:'메시지·첫마디', terms:/메시지|첫마디|대화|1:1 채팅|채팅 시작|댓글|답장|첫인사|첫 질문/, keywords:'대화 채팅 인사 전송'},
    {id:'audio', name:'음성·영상 재생', terms:/음성|영상|재생|통화|목소리|오디오|플레이리스트|파형/, keywords:'오디오 녹음 재생 버튼 동영상'}
  ]
};

function indexStyles(screens) {
  const byId = new Map(screens.map(screen => [screen.id, screen]));
  const index = new Map();
  for (const [section, styles] of Object.entries(styleSections)) {
    for (const definition of styles) {
      const references = new Map();
      for (const ref of readingCases[definition.topic] || []) references.set(ref.screen, ref);
      for (const id of definition.focus || []) references.set(id, evidenceByScreen.get(id) || {screen:id});
      const ids = new Set([...references.keys(), ...(definition.include || [])]);
      for (const screen of screens) {
        if (definition.terms && screen.parts.some(part => definition.terms.test(part))) ids.add(screen.id);
      }
      for (const id of definition.exclude || []) ids.delete(id);
      // This close-up shows an age-mode switch. The full image includes the height slider.
      if (definition.id === 'range') references.delete('coco-1');
      index.set(definition.id, {...definition, section, references, screens:Array.from(ids, id => byId.get(id)).filter(Boolean)});
    }
  }
  return index;
}
