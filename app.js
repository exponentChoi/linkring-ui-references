'use strict';

const catalog = window.LINKRING_CATALOG;
const apps = catalog.apps;
const appById = new Map(apps.map(app => [app.id, app]));
const labels = { '설정': '프로필 설정', '열람': '프로필 열람', '반응': '관심·대화' };
const markets = { '국내': '국내', '일본': '일본', '아시아': '기타 아시아', '글로벌': '글로벌' };
const parts = [
  ['사진 관리', /사진.*(?:슬롯|순서|선택|추가|그리드|편집|관리|지정)|대표 사진|추가 사진|대표 카드/],
  ['자기소개·문답', /문답|질문|자기소개|스토리카드|에세이|프롬프트|답변/],
  ['취향·공통점', /관심사|취향|취미|공통|가치관|궁합|성향/],
  ['인증·공개 범위', /인증|검증|공개|비공개|차단|보호|안심/],
  ['카드·목록', /카드|그리드|격자|목록|명함|사진 띠/],
  ['추천·필터', /추천|필터|탐색|지역|선호|오늘의|갱신/],
  ['관심·매칭', /매칭|매치|하트|좋아요|관심 (?:버튼|보내기|표현)|상호 관심|호감|받은 관심/],
  ['음성·영상', /음성|목소리|통화|영상/],
  ['메시지·첫마디', /메시지|첫마디|대화|인용|댓글|첫인사/],
  ['편집·미리보기', /편집|미리보기|수정|입력란|완성도|작성/]
];
const shots = apps.flatMap(app => app.screens.map(screen => {
  const observed = [screen.title, ...screen.parts].join(' ');
  const groups = parts.filter(([, pattern]) => pattern.test(observed)).map(([label]) => label);
  for (const [key, refs] of Object.entries(readingCases)) {
    if (refs.some(ref => ref.screen === screen.id)) {
      groups.push(patternTopics[key]?.name || readingTopics[key].name);
    }
  }
  const searchable = [app.name, app.latin, app.type, screen.title, screen.stage, labels[screen.stage], ...screen.parts, ...groups, screen.note].join(' ');
  return { ...screen, app, groups, searchable: normalize(searchable) };
}));
const shotById = new Map(shots.map(shot => [shot.id, shot]));
const benefits = [
  {
    area: '사진 설정', title: '대표 사진임을 어디에서 알려줄까?',
    current: '사진은 한 장 이상, 최대 다섯 장이다. 작성자가 대표 사진을 직접 고른다.',
    proposal: '대표 슬롯을 크게 두고 나머지 네 칸에 짧은 소재 예시를 넣는다. 대표 사진을 바꾸면 상대에게 보이는 미리보기에도 같은 사진이 맨 먼저 나오게 한다.',
    refs: ['omiai-1', 'omi-1', 'taimi-1']
  },
  {
    area: '공개 미리보기', title: '작성한 소개가 상대에게 어떻게 보일까?',
    current: '마이페이지의 내 프로필 확인과 프로필 수정은 별도 메뉴다. 기획 시연에는 카드 미리보기가 있다.',
    proposal: '편집 상단에 ‘상대에게 보이는 모습’을 둔다. 작성 중인 사진과 글을 추천 카드와 같은 순서로 보여주고, 돌아왔을 때 쓰던 위치를 유지한다.',
    refs: ['hinge-1', 'feeld-1', 'coffee-hanjan-1']
  },
  {
    area: '오늘의 추천', title: '몇 명을 더 볼 수 있는지 어디에 둘까?',
    current: '한국 시간 낮 12시 30분에 최대 네 명을 추천한다. 그날 추천된 인원수는 달라질 수 있다.',
    proposal: '사진 위의 ‘오늘 2 / 3’처럼 실제 인원으로 현재 위치를 표시한다. 마지막 카드에서는 다음 갱신 시각과 오늘 본 프로필 다시 보기를 함께 제시한다.',
    refs: ['diamatch-2', 'noondate-1', 'breeze-1']
  },
  {
    area: '취미 태그', title: '같이 좋아하는 것이 먼저 보일까?',
    current: '프로필 작성 시 취미를 고른다. 추천 카드에는 MBTI와 상대가 고른 취미가 나란히 나온다.',
    proposal: '겹치는 취미가 있으면 ‘함께 좋아해요’ 아래에 먼저 두고, 나머지는 ‘다른 관심사’에 둔다. 공통 취미가 없으면 상대의 취미만 자연스럽게 보여준다.',
    refs: ['wippy-1', 'with-jp-1', 'match-3']
  },
  {
    area: '자기소개', title: '긴 소개를 읽기 전에 무엇을 알 수 있을까?',
    current: '자기소개 외에 ‘주말 활동’, ‘선호하는 데이트’ 등 짧은 질문에 항목당 50자까지 답할 수 있다.',
    proposal: '공개 카드에는 작성자가 답한 질문 하나를 사진 바로 다음에 배치한다. 질문과 답을 한 묶음으로 보여주면 어떤 말에 반응할지 고르기 쉽다.',
    refs: ['willu-2', 'tulip-2', 'bumble-2']
  },
  {
    area: '관심 표현', title: '넘겨 보기와 관심 보내기가 구별될까?',
    current: '좌우 이동으로 프로필을 둘러보고 ‘관심 있어요’로 한 사람에게 관심을 보낸다. 서로 관심을 보내면 채팅이 열린다.',
    proposal: '하단 버튼에 ‘관심 있어요’와 ‘다음 프로필’을 적고 전송 뒤에는 ‘관심 보냄’을 유지한다. 문답을 대화에 활용한다면 서로 연결된 뒤 첫 메시지에 인용하는 안을 시험해볼 수 있다.',
    refs: ['glam-3', 'hinge-4', 'coffee-meets-bagel-3']
  },
  {
    area: '정보 공개', title: '내 소개와 원하는 상대 조건을 어떻게 구분할까?',
    current: '작성 폼에는 내 지역과 자기소개 외에 추천받을 나이와 지역을 입력하는 ‘원하는 상대’ 구역이 있다.',
    proposal: '편집할 때 ‘프로필에 표시’와 ‘추천에만 사용’을 구역 제목 옆에 안내한다. 공개 미리보기에서는 상대가 읽게 될 소개와 사진만 확인하도록 한다.',
    refs: ['hinge-2', 'lex-3', 'shaadi-1']
  }
];

const featured = [
  'noondate-1','feeld-1','wippy-1','bumble-2','diamatch-1','omi-1',
  'hinge-1','willu-2','coffee-hanjan-1','omiai-1','coffee-meets-bagel-3','tinder-1',
  'tulip-1','pairs-2','with-jp-3','taimi-2'
];
const ordered = [];
const listed = new Set();
function offer(shot) {
  if (shot && !listed.has(shot.id)) { ordered.push(shot); listed.add(shot.id); }
}
featured.forEach(id => offer(shotById.get(id)));
for (let round = 0; round < Math.max(...apps.map(app => app.screens.length)); round++) {
  apps.forEach(app => offer(shotById.get(app.screens[round]?.id)));
}

const $ = id => document.getElementById(id);
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
})[char]);
function normalize(text) {
  return text.toLocaleLowerCase().normalize('NFKC').replace(/[\s·._-]/g,'');
}
const pageSize = 24;
let limit = pageSize;
let results = [];
let selected = [];
let lastOpener = null;
let lastLayout = '';
let noticeTimer;
const saveKey = 'linkring-reference-saved-v1';
let saved = new Set();
try {
  const stored = JSON.parse(localStorage.getItem(saveKey) || '[]');
  if (Array.isArray(stored)) saved = new Set(stored.filter(id => shotById.has(id)));
} catch { /* The gallery also works in browsers with storage disabled. */ }
const paramNames = ['view','pattern','stage','market','app','part','kind','q','screen','compare'];
const views = ['screens','patterns','apps','guide','saved'];
const componentNames = [...new Set([...parts.map(([name])=>name), ...Object.entries(readingTopics).map(([key,topic])=>patternTopics[key]?.name || topic.name)])];
const sourceKinds = [...new Set(shots.map(shot => shot.kind))];
const initial = {view:'patterns',pattern:'',stage:'',market:'',app:'',part:'',kind:'',q:'',screen:'',compare:''};

function decodeRoute() {
  const params = new URLSearchParams(location.search);
  const next = {...initial};
  for (const key of paramNames) if (params.has(key)) next[key] = params.get(key);
  if (!params.has('view') && !params.has('pattern') && paramNames.some(key=>key!=='view' && params.has(key))) next.view='screens';
  if (!views.includes(next.view)) next.view = 'screens';
  if (next.view !== 'patterns' || !Object.hasOwn(readingTopics,next.pattern)) next.pattern='';
  if (!Object.hasOwn(labels,next.stage)) next.stage = '';
  if (!Object.hasOwn(markets,next.market)) next.market = '';
  if (!appById.has(next.app)) next.app = '';
  if (!componentNames.includes(next.part)) next.part = '';
  if (!sourceKinds.includes(next.kind)) next.kind = '';
  if (!shotById.has(next.screen)) next.screen = '';
  const compared = [...new Set(next.compare.split(',').filter(id => shotById.has(id)))].slice(0,3);
  next.compare = compared.length >= 2 && !next.screen ? compared.join(',') : '';
  return next;
}
let route = decodeRoute();

function urlFor(state) {
  const url = new URL(location.href);
  url.search = '';
  url.hash = '';
  for (const key of paramNames) {
    if (key==='view' && state.view==='patterns' && (state.pattern || state.screen || state.compare)) {
      url.searchParams.set('view','patterns');
      continue;
    }
    if (state[key] && state[key] !== initial[key]) url.searchParams.set(key,state[key]);
  }
  return url;
}
function change(patch, {method='replace', scroll=false, overlay=false} = {}) {
  const previous = route;
  route = {...route,...patch};
  const nextUrl = urlFor(route);
  if (nextUrl.href !== location.href) {
    const historyState = {linkringOverlay: overlay || (method === 'replace' && !!(route.screen || route.compare) && history.state?.linkringOverlay)};
    // Standalone local files may have restricted history on some browsers.
    try { history[method === 'push' ? 'pushState' : 'replaceState'](historyState,'',nextUrl); } catch {}
  }
  const dataChanged = ['view','market','app','part','stage','kind','q'].some(key => previous[key] !== route[key]);
  if (dataChanged) { limit=pageSize; renderContent(); }
  renderOverlay();
  if (scroll) window.scrollTo({top:0,behavior:'instant'});
}
function openOverlay(patch, opener) {
  if (!$('viewer').open && !$('comparison').open) lastOpener = opener || document.activeElement;
  change({screen:'',compare:'',...patch},{method:(route.screen || route.compare) ? 'replace' : 'push',overlay:true});
}
function closeOverlay() {
  if (history.state?.linkringOverlay) history.back();
  else change({screen:'',compare:''});
}
function menuView(view) {
  change({...initial,view},{method:'push',scroll:true});
}
function showApp(id) {
  change({...initial,app:id,view:'screens'},{method:'push',scroll:true});
}
function safeLink(url,label) {
  if (!/^https?:\/\//i.test(url)) return '';
  return `<a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(label)}</a>`;
}
function chips(values) {
  return `<div class="tags">${values.map(tag=>`<span class="tag">${escapeHTML(tag)}</span>`).join('')}</div>`;
}
function imageTag(shot, full=false, priority=false) {
  return `<img src="${escapeHTML(full ? shot.full : shot.thumb)}" width="${shot.width}" height="${shot.height}"
    alt="${escapeHTML(shot.app.name+' · '+shot.title)}" data-image="${shot.id}" ${full?'class="full-image"':''}
    loading="${full || priority ? 'eager':'lazy'}" decoding="async">`;
}
function meta(shot, showSource=false) {
  const shortSource={'스토어 소개 이미지':'스토어 소개','공식 제품 이미지':'제품 소개','공식 도움말':'공식 도움말','공개 양식 캡처':'공개 양식'};
  const source=showSource ? ' · '+shortSource[shot.kind] : '';
  return `<div class="meta"><strong>${escapeHTML(shot.app.name)}</strong> · ${labels[shot.stage]}${source}</div>`;
}
function actions(shot) {
  return `<button class="small-action" type="button" data-action="pick" data-id="${shot.id}"></button>
    <button class="small-action save" type="button" data-action="star" data-id="${shot.id}"></button>`;
}
function screenCard(shot,index) {
  return `<article class="screen-card" data-inspect-card="${shot.id}">
    <button type="button" class="poster" style="--mat:${shot.mat}" data-action="inspect" data-id="${shot.id}" aria-expanded="false" aria-label="${escapeHTML(shot.app.name+' '+shot.title+' 펼치기')}">
      ${imageTag(shot,false,index<4)}<span class="open-hint" aria-hidden="true">⤢</span>
    </button>
    <div class="card-copy">${meta(shot,true)}<h3><button type="button" class="card-title" data-action="inspect" aria-expanded="false" data-id="${shot.id}">${escapeHTML(shot.title)}</button></h3><p class="archive-note">${escapeHTML(shot.note)}</p>
      <div class="card-actions">${actions(shot)}</div></div>
  </article>`;
}
function fillSelect(id, options, placeholder, value) {
  const el=$(id);
  el.replaceChildren(new Option(placeholder,''),...options.map(([key,text])=>new Option(text,key)));
  el.value=value;
}
function empty(title, message, action, button) {
  return `<div class="empty"><h3>${escapeHTML(title)}</h3><p>${escapeHTML(message)}</p><button type="button" class="button light" data-action="${action}">${escapeHTML(button)}</button></div>`;
}
function filterShots(ignoreStage=false) {
  const query=normalize(route.q);
  return ordered.filter(shot =>
    (route.view !== 'saved' || saved.has(shot.id)) &&
    (!route.market || shot.app.market === route.market) &&
    (!route.app || shot.app.id === route.app) &&
    (ignoreStage || !route.stage || shot.stage === route.stage) &&
    (!route.part || shot.groups.includes(route.part)) &&
    (!route.kind || shot.kind === route.kind) &&
    (!query || shot.searchable.includes(query)));
}
function renderGrid() {
  if (inspection && $('screen-grid').contains(inspection.cell)) closeInspection();
  const rows = results.slice(0,limit);
  const noun = route.stage ? labels[route.stage] : route.view==='saved' ? '저장한 화면' : '전체 화면';
  $('result-heading').innerHTML=`${noun}<span>${results.length}장</span>`;
  $('screen-grid').innerHTML = rows.length ? rows.map(screenCard).join('') :
    route.view==='saved' && !saved.size ?
      empty('아직 저장한 화면이 없어요','마음에 드는 화면에서 저장을 누르면 여기에 모입니다.','all','화면 둘러보기') :
      empty('조건에 맞는 화면이 없어요','검색어나 필터를 바꾸면 다른 화면을 볼 수 있어요.','reset','필터 초기화');
  $('more-row').hidden = results.length <= pageSize;
  $('load-more').hidden = results.length <= limit;
  $('shown-count').textContent=`총 ${results.length}장 중 ${rows.length}장 표시`;
  syncActions();
}
function renderLibrary() {
  const faceted = filterShots(true);
  const choices=[['','전체 화면'],...Object.entries(labels)];
  $('stages').innerHTML=choices.map(([key,text])=>`<button type="button" aria-label="${text}" aria-pressed="${route.stage===key}" data-action="stage" data-id="${key}"><span class="stage-dot" aria-hidden="true"></span><span class="stage-full">${text}</span><span class="stage-compact">${key || '전체'}</span><span class="num">${key ? faceted.filter(shot=>shot.stage===key).length : faceted.length}</span></button>`).join('');
  fillSelect('market',Object.entries(markets),'전체 지역',route.market);
  const appOptions=apps.filter(app=>!route.market || app.market===route.market).sort((a,b)=>a.name.localeCompare(b.name,'ko')).map(app=>[app.id,app.name]);
  fillSelect('app-filter',appOptions,'모든 서비스',route.app);
  fillSelect('component',componentNames.map(name=>[name,name]),'모든 컴포넌트',route.part);
  fillSelect('source-kind',sourceKinds.map(kind=>[kind,kind]),'모든 자료',route.kind);
  if ($('search').value!==route.q) $('search').value=route.q;
  $('reset-filters').hidden=!(route.market || route.app || route.stage || route.q || route.part || route.kind);
  $('app-context').hidden=!route.app;
  if (route.app) {
    const app=appById.get(route.app);
    $('app-context').innerHTML=`<div><strong>${escapeHTML(app.name)}</strong><span class="meta">${escapeHTML(markets[app.market]+' · '+app.type)}</span></div><p>${escapeHTML(app.flow)}</p>
      <div class="sources">${app.sources.map(s=>safeLink(s.url,s.label)).join('')}</div>`;
  }
  results=filterShots();
  renderGrid();
}
function renderDirectory() {
  closeDirectoryExpansion();
  if ($('directory-search').value!==route.q) $('directory-search').value=route.q;
  $('regions').innerHTML=[['','전체 지역'],...Object.entries(markets)].map(([key,label])=>`<button type="button" data-action="region" data-id="${key}" aria-pressed="${route.market===key}">${label}</button>`).join('');
  const query=normalize(route.q);
  const matches=apps.filter(app=>(!route.market || app.market===route.market) && normalize([app.name,app.latin,app.type,app.why].join(' ')).includes(query));
  $('directory-count').textContent=`서비스 ${matches.length}개`;
  $('app-grid').innerHTML=matches.length ? matches.map((app,i)=>{
    const images=app.screens.slice(0,3).map(s=>shotById.get(s.id));
    return `<article class="app-item"><button type="button" class="app-thumbs" style="--mat:${images[0].mat}" data-action="browse-app" aria-expanded="false" data-id="${app.id}" aria-label="${escapeHTML(app.name+' 화면 펼치기')}">${images.map(s=>imageTag(s,false,i<3)).join('')}</button>
      <div class="meta">${escapeHTML(markets[app.market]+' · '+app.type)}</div><h3>${escapeHTML(app.name)}${app.latin && app.name.toLowerCase()!==app.latin.toLowerCase() ? ` <small class="meta">${escapeHTML(app.latin)}</small>` : ''}</h3>
      <p>${escapeHTML(app.why)}</p><button type="button" class="inline-link" data-action="browse-app" aria-expanded="false" data-id="${app.id}">화면 ${app.screens.length}장 펼치기</button></article>`
  }).join('') : empty('조건에 맞는 앱이 없어요','다른 이름이나 지역으로 찾아보세요.','directory-reset','전체 앱 보기');
}
function renderGuide() {
  $('guide').innerHTML=`<div class="guide-grid">${benefits.map(item=>{
      return `<article class="guide-case"><div class="guide-top">${item.area}</div><div class="guide-body"><h3>${item.title}</h3>
        <dl><div><dt>현재 링크링</dt><dd>${item.current}</dd></div><div><dt>적용 제안</dt><dd>${item.proposal}</dd></div></dl>
        <div class="study-grid">${item.refs.map(id=>studyCard({screen:id})).join('')}</div></div></article>`
    }).join('')}</div>`;
}
function renderContent() {
  closeInspection();
  if (route.view!=='apps') closeDirectoryExpansion();
  document.body.dataset.view=route.view;
  const screenView=['screens','saved'].includes(route.view);
  $('library').hidden=!screenView; $('directory').hidden=route.view!=='apps'; $('guide').hidden=route.view!=='guide';
  $('patterns').hidden=route.view!=='patterns';
  const pageCopy={
    screens:['전체 화면','앱, 화면 단계, 컴포넌트로 찾아보세요. 이미지를 누르면 그 자리에서 전체 화면과 출처가 펼쳐집니다.'],
    patterns:['링크링 UI 레퍼런스','같은 기능을 여러 서비스에서 어떻게 풀었는지 나란히 보세요. 이미지를 누르면 그 자리에서 전체 화면이 펼쳐집니다.'],
    apps:['서비스 목록','국내외 데이팅 앱과 소개팅 신청 서비스의 이용 흐름을 살펴보세요. 성격 유형 입력을 참고한 인접 서비스도 함께 볼 수 있습니다.'],
    guide:['링크링 적용안','사진 설정부터 상호 관심까지, 현재 링크링 화면을 기준으로 정리한 디자인 제안입니다.'],
    saved:['저장한 화면','이 브라우저에서 고른 화면이에요. 나란히 비교한 화면은 링크로 공유할 수 있어요.']
  };
  const [title,lede]=pageCopy[route.view];
  $('page-title').textContent=title; $('page-lede').textContent=lede;
  const stats=route.view==='patterns'
    ? [['비교 주제',Object.keys(readingTopics).length],['전체 화면',shots.length]]
    : [['수록 서비스',apps.length],['수록 화면',shots.length]];
  $('totals').innerHTML=stats.map(([label,value])=>`<div><dt>${label}</dt><dd>${value}</dd></div>`).join('');
  document.title=title+' · 링크링';
  for (const btn of document.querySelectorAll('button[data-view]')) {
    if (btn.dataset.view===route.view) btn.setAttribute('aria-current','page');
    else btn.removeAttribute('aria-current');
  }
  if (screenView) renderLibrary();
  else if (route.view==='apps') renderDirectory();
  else if (route.view==='patterns') renderReading();
  else renderGuide();
  syncActions();
}
function syncActions() {
  $('saved-count').textContent=saved.size;
  for (const button of document.querySelectorAll('[data-action="pick"],[data-action="star"]')) {
    const {id,action}=button.dataset;
    const isPick=action==='pick', active=isPick ? selected.includes(id) : saved.has(id);
    const icon=isPick ? `<span class="plus" aria-hidden="true">${active?'✓':'+'}</span>` : '<span class="bookmark-icon" aria-hidden="true"></span>';
    const label=isPick ? (active?'비교 선택됨':'비교') : (active?'저장됨':'저장');
    button.innerHTML=icon+label;
    button.setAttribute('aria-pressed',String(active));
    button.setAttribute('aria-label',shotById.get(id).app.name+' '+shotById.get(id).title+' '+label);
  }
  $('dock').hidden=!selected.length;
  $('dock-label').textContent=`비교할 화면 ${selected.length} / 3`;
  $('open-compare').disabled=selected.length<2;
  $('open-compare').title=selected.length<2?'화면을 한 장 더 선택하세요':'선택한 화면 나란히 보기';
}


function dialogRefs(shot) {
  const links=[];
  const seen=new Set();
  for (const entry of [{label:shot.kind+' 출처',url:shot.source}, ...shot.app.sources]) {
    if (!seen.has(entry.url)) { seen.add(entry.url); links.push(safeLink(entry.url,entry.label)); }
  }
  return links.join('');
}
function viewerSequence(shot) {
  if (route.view==='patterns') {
    const refs=readingCases[route.pattern || defaultPattern].map(ref=>shotById.get(ref.screen)).filter(Boolean);
    if (refs.some(ref=>ref.id===shot.id)) return refs;
  }
  return !['apps','guide'].includes(route.view) && results.some(s=>s.id===shot.id) ? results : ordered;
}
function renderViewer(shot) {
  const sequence=viewerSequence(shot), index=sequence.findIndex(s=>s.id===shot.id);
  $('viewer').innerHTML=`<div class="dialog-bar"><h2 id="viewer-title">${escapeHTML(shot.app.name)} · ${labels[shot.stage]}</h2><button type="button" class="icon-button" data-action="close" aria-label="확대 보기 닫기">×</button></div>
    <div class="viewer-body"><div class="viewer-media" style="--mat:${shot.mat}">${imageTag(shot,true)}
      <div class="media-links"><a href="${escapeHTML(shot.full)}" target="_blank" rel="noopener">새 탭에서 확대</a>
      ${safeLink(shot.image,shot.animated?'움직이는 공식 원본':'공식 원본 이미지')}</div></div>
      <div class="viewer-text"><div class="meta">${escapeHTML(markets[shot.app.market])} · ${escapeHTML(shot.kind)}</div><h3>${escapeHTML(shot.title)}</h3>
      <p class="lead-note">${escapeHTML(shot.note)}</p>${chips(shot.parts)}
      ${route.view==='patterns' ? patternViewerNote(route.pattern || defaultPattern,shot.id) : ''}
      <div class="detail-block"><h4>서비스 이용 흐름</h4><p>${escapeHTML(shot.app.flow)}</p></div>
      <div class="detail-block"><h4>링크링에서 볼 점</h4><p>${escapeHTML(shot.app.why)}</p></div>
      <div class="detail-block"><h4>공식 출처</h4><div class="sources">${dialogRefs(shot)}</div></div>
      <div class="viewer-actions">${actions(shot)}<button type="button" class="small-action" data-action="copy">화면 링크 복사</button></div>
      <span class="dialog-feedback" aria-live="polite"></span></div></div>
    <div class="viewer-foot"><button type="button" class="inline-link" data-action="app" data-id="${shot.app.id}">${escapeHTML(shot.app.name)} 화면 모두 보기</button>
      <div class="pager"><span class="meter">${index+1} / ${sequence.length}</span><button type="button" class="small-action" data-action="prev" ${index<=0?'disabled':''}>이전</button>
      <button type="button" class="small-action" data-action="next" ${index>=sequence.length-1?'disabled':''}>다음</button></div></div>`;
}
function renderComparison(ids, showCrop) {
  const items=ids.map(id=>shotById.get(id));
  const topic=route.pattern || defaultPattern;
  const refs=new Map(route.view==='patterns' ? readingCases[topic].map(ref=>[ref.screen,ref]) : []);
  const hasCloseups=ids.every(id=>refs.get(id)?.crop);
  const closeups=hasCloseups && (showCrop ?? (topic!=='home'));
  $('comparison').innerHTML=`<div class="dialog-bar"><h2 id="compare-title">화면 ${ids.length}장 나란히 비교</h2><div class="compare-bar-actions"><button type="button" class="button light" data-action="copy">비교 링크 복사</button><button type="button" class="icon-button" data-action="close" aria-label="비교 닫기">×</button></div></div>
    ${hasCloseups?`<div class="compare-detail-mode"><button type="button" class="crop-switch" data-compare-crop aria-pressed="${closeups}">${closeups?'전체 화면으로 비교':'조작부 확대로 비교'}</button></div>`:''}
    <div class="compare-columns" data-three="${ids.length===3}" style="--columns:${ids.length}">
    ${items.map(shot=>`<div class="compare-top"><button type="button" class="compare-figure${closeups?' evidence-picture':''}" data-action="open" data-id="${shot.id}" aria-label="${escapeHTML(shot.app.name+' '+shot.title+' 확대')}" style="--mat:${shot.mat}">${closeups?evidencePicture(refs.get(shot.id).crop,refs.get(shot.id).title):imageTag(shot,true)}</button>${meta(shot)}</div>`).join('')}
    ${items.map(shot=>`<article class="compare-col"><span class="compare-mobile-name">${escapeHTML(shot.app.name)}</span><h3>${escapeHTML(refs.get(shot.id)?.title || shot.title)}</h3>${chips(shot.parts)}<p>${escapeHTML(refs.get(shot.id)?.note || shot.note)}</p>
        <div class="sources">${safeLink(shot.source,shot.kind+' 출처')}<button type="button" class="inline-link" data-action="open" data-id="${shot.id}">상세 보기</button></div></article>`).join('')}
    </div><span class="dialog-feedback" aria-live="polite"></span>`;
  if (hasCloseups) $('comparison').querySelector('[data-compare-crop]').onclick=()=>{
    renderComparison(ids,!closeups);
    $('comparison').querySelector('[data-compare-crop]').focus({preventScroll:true});
  };
}
function renderOverlay() {
  const key=route.screen || route.compare;
  if (key === lastLayout) { syncActions(); return; }
  lastLayout=key;
  const viewer=$('viewer'), comparison=$('comparison');
  if (!route.screen && viewer.open) viewer.close();
  if (!route.compare && comparison.open) comparison.close();
  if (route.screen) {
    renderViewer(shotById.get(route.screen));
    if (!viewer.open) viewer.showModal();
    viewer.scrollTop=0;
  } else if (route.compare) {
    selected=route.compare.split(',');
    renderComparison(selected);
    if (!comparison.open) comparison.showModal();
    comparison.scrollTop=0;
  } else if (lastOpener?.isConnected) {
    lastOpener.focus({preventScroll:true});
    lastOpener=null;
  }
  syncActions();
}
function moveShot(direction) {
  const shot=shotById.get(route.screen);
  if (!shot) return;
  const sequence=viewerSequence(shot), next=sequence[sequence.findIndex(s=>s.id===shot.id)+direction];
  if (!next) return;
  const focusAction=document.activeElement?.dataset.action;
  change({screen:next.id});
  // Keep keyboard navigation inside the open dialog when replacing its contents.
  const target=$('viewer').querySelector(`[data-action="${focusAction==='prev'?'prev':'next'}"]:not(:disabled)`)
    || $('viewer').querySelector('[data-action="close"]');
  target?.focus({preventScroll:true});
}
function toast(message) {
  clearTimeout(noticeTimer);
  const live=document.querySelector('dialog[open] .dialog-feedback') || $('notice');
  live.hidden=false; live.textContent=message;
  noticeTimer=setTimeout(()=>{live.textContent='';if(live===$('notice')) live.hidden=true;},2600);
}
function star(id) {
  const adding=!saved.has(id);
  if (adding) saved.add(id); else saved.delete(id);
  let persisted=true;
  try {localStorage.setItem(saveKey,JSON.stringify([...saved]));} catch {persisted=false;}
  if (route.view==='saved') renderLibrary(); else syncActions();
  toast(adding ? (persisted?'이 브라우저에 저장했어요.':'지금 열린 페이지에 저장했어요.') : '저장한 화면에서 뺐어요.');
}
function pick(id) {
  if (selected.includes(id)) selected=selected.filter(value=>value!==id);
  else if (selected.length<3) selected=[...selected,id];
  else {toast('한 번에 세 장까지 비교할 수 있어요. 선택한 화면 하나를 해제하세요.');return;}
  syncActions();
}
async function copyLink(state=route,hash='') {
  const url=new URL(document.querySelector('link[rel="canonical"]').href);
  url.search=urlFor(state).search;
  url.hash=hash;
  try {
    await navigator.clipboard.writeText(url.href); toast('공유 링크를 복사했어요.');
  } catch {
    const parent=document.querySelector('dialog[open] .dialog-feedback') || $('notice');
    parent.hidden=false;parent.replaceChildren();
    const input=document.createElement('input');
    input.className='copy-field';input.readOnly=true;input.value=url.href;input.setAttribute('aria-label','공유할 주소');
    parent.append('아래 주소를 복사하세요.',input);input.select();
  }
}
function resetFilters() {
  change({...initial,view:route.view});
}
document.addEventListener('click',event=>{
  const button=event.target.closest('button');
  if (!button || button.disabled) return;
  if (button.dataset.view) {menuView(button.dataset.view);return;}
  const {action,id}=button.dataset;
  switch (action) {
    case 'inspect': inspectScreen(button); break;
    case 'browse-app': browseDirectory(button); break;
    case 'open': openOverlay({screen:id},button); break;
    case 'close': closeOverlay(); break;
    case 'prev': moveShot(-1); break;
    case 'next': moveShot(1); break;
    case 'stage': change({stage:id}); break;
    case 'region': change({market:id}); break;
    case 'directory-reset': menuView('apps'); break;
    case 'all': menuView('screens'); break;
    case 'reset': resetFilters(); break;
    case 'copy': copyLink(); break;
    case 'star': star(id); break;
    case 'pick': pick(id); break;
    case 'app': showApp(id); break;
  }
});
$('search').addEventListener('input',event=>change({q:event.target.value}));
$('directory-search').addEventListener('input',event=>change({q:event.target.value}));
$('market').addEventListener('change',event=>{
  const market=event.target.value;
  change({market,app:route.app && market && appById.get(route.app).market!==market ? '' : route.app});
});
for (const [id,key] of [['app-filter','app'],['component','part'],['source-kind','kind']]) {
  $(id).addEventListener('change',event=>change({[key]:event.target.value}));
}
$('reset-filters').addEventListener('click',resetFilters);
$('load-more').addEventListener('click',()=>{
  const start=limit;
  limit+=pageSize;
  renderGrid();
  const newCard=$('screen-grid').children[start]?.querySelector('.poster');
  newCard?.focus({preventScroll:true});
  newCard?.scrollIntoView({block:'nearest'});
});
$('clear-compare').addEventListener('click',()=>{selected=[];syncActions();});
$('open-compare').addEventListener('click',event=>{
  if (selected.length<2) return;
  const patch={compare:selected.join(',')};
  if (route.view==='patterns') {
    const match=Object.keys(readingCases).find(key=>selected.every(id=>readingCases[key].some(ref=>ref.screen===id)));
    if (match) patch.pattern=match;
  }
  openOverlay(patch,event.currentTarget);
});
for (const dialog of [$('viewer'),$('comparison')]) {
  dialog.addEventListener('cancel',event=>{event.preventDefault();closeOverlay();});
  dialog.addEventListener('click',event=>{
    if (event.target!==dialog) return;
    const box=dialog.getBoundingClientRect();
    if (event.clientX<box.left || event.clientX>box.right || event.clientY<box.top || event.clientY>box.bottom) closeOverlay();
  });
}
document.addEventListener('keydown',event=>{
  if (!$('viewer').open || event.altKey || event.ctrlKey || event.metaKey || event.target.tagName==='INPUT') return;
  if (event.key==='ArrowRight' || event.key==='ArrowLeft') {
    event.preventDefault(); moveShot(event.key==='ArrowRight' ? 1 : -1);
  }
});
document.addEventListener('error',event=>{
  const img=event.target;
  if (img.tagName==='IMG' && img.dataset.image && !img.dataset.retried) {
    img.dataset.retried='true';
    const original=shotById.get(img.dataset.image)?.image;
    if (original) img.src=original;
  }
},true);
window.addEventListener('popstate',()=>{
  const next=decodeRoute();
  const previous=route;
  const changedContent=['view','market','app','part','stage','kind','q'].some(key=>next[key]!==route[key]);
  route=next;
  if(changedContent) {limit=pageSize;renderContent();}
  renderOverlay();
  if (route.view==='patterns' && !route.screen && !route.compare && (route.pattern!==previous.pattern || changedContent)) {
    if (route.pattern) followReadingAddress();
    else window.scrollTo({top:0,behavior:'instant'});
  }
});
window.addEventListener('storage',event=>{
  if(event.key!==saveKey && event.key!==null) return;
  try {
    const ids=JSON.parse(localStorage.getItem(saveKey)||'[]');
    saved=new Set(Array.isArray(ids)?ids.filter(id=>shotById.has(id)):[]);
    if(route.view==='saved') renderLibrary(); else syncActions();
  } catch {}
});
window.addEventListener('hashchange',()=>{
  if (route.view==='patterns' && !route.screen && !route.compare && location.hash.startsWith('#case-')) followReadingAddress();
});
const mobileFilters=window.matchMedia('(max-width:740px)');
function fitFilters(){ $('more-filters').open=!mobileFilters.matches; }
fitFilters();
mobileFilters.addEventListener('change',fitFilters);
renderContent();
renderOverlay();
if (route.view==='patterns' && (route.pattern || location.hash.startsWith('#case-')) && !route.screen && !route.compare) followReadingAddress();
