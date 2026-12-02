'use strict';

let chooserListKey = null;
const appPatternTags = new Map();
let selectedGalleryKey = '';
let galleryRows = [];
let largeGallery = false;
const lastGalleryState = new Map();

function isGallery(view) {
  return view === 'apps' || view === 'styles';
}

function galleryState(view, id, keepSearch=false) {
  const state = {...initial, view, [view === 'apps' ? 'app' : 'style']:id};
  if (keepSearch) {
    state.q = route.q;
    if (view === 'apps') state.market = route.market;
  }
  return state;
}

function choiceLink(item, quick=false) {
  const url = urlFor(galleryState(route.view,item.id,true));
  const count = quick ? '' : `<span class="choice-count" aria-hidden="true">${item.screens.length}</span>`;
  return `<a href="${escapeHTML(url.search)}" data-choice="${item.id}" class="gallery-choice"><span>${escapeHTML(item.name)}</span>${count}</a>`;
}

function showChooser(open) {
  $('browse').classList.toggle('choosing', open);
  $('chooser-toggle').setAttribute('aria-expanded', String(open));
  if (open) $('chooser-search').focus({preventScroll:true});
}

function renderChooser(matches, active) {
  if (chooserListKey !== route.q) {
    chooserListKey = route.q;
    $('chooser-search').value = route.q;
    const groups = Object.keys(styleSections).map(section => {
      const group = matches.filter(style => style.section === section);
      return group.length ? `<div class="style-group"><h3>${escapeHTML(section)}</h3>${group.map(item => choiceLink(item)).join('')}</div>` : '';
    });
    $('browse-options').innerHTML = matches.length ? groups.join('') : '<p class="chooser-empty">검색 결과가 없어요. <button type="button" data-clear-chooser>검색 초기화</button></p>';
    $('browse-options').scrollTop = 0;
  }

  const shortcuts = ['tabs','radio','check','mbti','birthday','grid','sheet'].map(id => matches.find(item => item.id === id)).filter(Boolean);
  const quick = active ? [active,...shortcuts.filter(item => item !== active)] : shortcuts;
  $('quick-choices').innerHTML = quick.map(item => choiceLink(item,true)).join('');
  for (const link of $('browse').querySelectorAll('[data-choice]')) {
    if (link.dataset.choice === active?.id) link.setAttribute('aria-current','true');
    else link.removeAttribute('aria-current');
  }
}

function galleryCard(shot, style, index) {
  const ref = style?.references.get(shot.id);
  const layout = ref && layoutStudies[shot.id];
  const closeup = layout?.box || ref?.crop;
  let ratio = shot.width / shot.height;
  if (layout?.box) {
    const [left,top,right,bottom] = layout.box;
    ratio *= (right-left)/(bottom-top);
  } else if (ref?.crop) {
    ratio = ref.crop.w/ref.crop.h;
  }
  const title = closeup ? (layout?.label || controlCaptions[shot.id]?.[0] || ref.title) : shot.title;
  const art = closeup
    ? studyImage(shot,ref,layout?.box,title,index<3)
    : `<span class="gallery-original">${imageTag(shot,{original:true,eager:index<3})}</span>`;
  const pattern = !style && appPatternTags.get(shot.id);
  const caption = style ? `<div class="gallery-caption gallery-byline">
    <a href="${escapeHTML(urlFor(galleryState('apps',shot.app.id)).search)}" data-gallery-app="${shot.app.id}">${escapeHTML(shot.app.name)}</a>
  </div>` : '';
  const tag = pattern ? `<div class="app-tag-row">
    <a class="app-ui-tag" href="${escapeHTML(urlFor(galleryState('styles',pattern.id)).search)}" data-style-tag="${pattern.id}" aria-label="${escapeHTML(pattern.name+' 비교 보기')}">${escapeHTML(pattern.name)}</a>
  </div>` : '';
  return `<article class="gallery-card" data-inspect-card="${shot.id}">
    <button type="button" class="gallery-picture" style="--mat:${shot.mat};--media-ratio:${ratio}" data-action="inspect" data-id="${shot.id}" aria-expanded="false" aria-label="${escapeHTML(shot.app.name+' '+title+' 원본 펼치기')}">
      ${art}
    </button>${tag}${caption}</article>`;
}

function galleryExtras(style) {
  const target = $('gallery-support');
  target.replaceChildren();
  const key = style?.demo || style?.topic;
  const demo = patternTopics[key];
  if (!demo) return;
  target.innerHTML = `<details class="gallery-demo"><summary>링크링 예시 눌러보기</summary><div class="practice" id="gallery-practice">
    <div class="practice-copy"><h3>${escapeHTML(demo.title)}</h3><p>${escapeHTML(demo.tip)}</p><button type="button" class="small-action" data-reset-practice>다시 해보기</button></div>
    <div class="demo-device"><div class="device-bar"><span class="rings" aria-hidden="true"></span><strong>${escapeHTML(demo.context)}</strong></div><div class="demo-stage" id="demo-stage"></div></div></div></details>
    ${(patternGuides[key] || []).map(guide=>`<details class="text-guide"><summary>${escapeHTML(guide.brand)} 공식 이용 안내</summary><p>${escapeHTML(guide.note)}</p>${safeLink(guide.page,guide.title)}</details>`).join('')}`;
  const stage = $('demo-stage');
  const mount = () => demo.mount(stage);
  target.querySelector('.gallery-demo').ontoggle = event => {
    if (event.currentTarget.open && !stage.childElementCount) mount();
  };
  target.querySelector('[data-reset-practice]').onclick = mount;
}

function renderAppStack() {
  const search = $('app-gallery-search');
  if (search.value !== route.q) search.value = route.q;
  $('browse-region').value = route.market;
  const query = normalize(route.q);
  const matches = appsByScreenCount.filter(app =>
    (!route.market || app.market === route.market) && normalize([app.name,app.latin].join(' ')).includes(query)
  );
  const groups = matches.map(app => ({
    app,
    screens:app.screens.map(screen => shotById.get(screen.id))
  }));
  galleryRows = groups.flatMap(group => group.screens);
  $('gallery-title').textContent = '앱별 화면';
  $('gallery-meta').textContent = `앱 ${matches.length}개 · 화면 ${galleryRows.length}장`;
  $('gallery-size').hidden = !groups.length;
  document.title = '앱별 화면 · 링크링';
  $('browse-grid').innerHTML = groups.length ? groups.map(({app,screens},position) => `
    <section class="app-group" id="gallery-app-${app.id}" aria-labelledby="app-heading-${app.id}">
      <header class="app-group-heading">
        <h2 id="app-heading-${app.id}" tabindex="-1">${escapeHTML(app.name)}</h2>
      </header>
      <div class="app-screen-grid browse-grid">
        ${screens.map((shot,index) => galleryCard(shot,null,position === 0 ? index : Infinity)).join('')}
      </div>
    </section>`).join('') : '<p class="chooser-empty">조건에 맞는 앱이 없어요. <button type="button" data-clear-chooser>검색 초기화</button></p>';
}

function renderBrowse() {
  const byApp = route.view === 'apps';
  $('style-chooser').hidden = byApp;
  $('app-gallery-tools').hidden = !byApp;
  $('browse-grid').classList.toggle('app-stack',byApp);
  const navLink = document.querySelector('.primary-nav [data-view="'+route.view+'"]');
  if (byApp) {
    const key = JSON.stringify(['apps',route.q,route.market]);
    if (key !== selectedGalleryKey) {
      selectedGalleryKey = key;
      delete $('browse').dataset.selection;
      galleryExtras(null);
      renderAppStack();
    }
    return;
  }
  const query = normalize(route.q);
  const matches = [...stylesById.values()].filter(style =>
    normalize([style.name,style.id,style.section,style.keywords].join(' ')).includes(query)
  );
  const active = matches.find(style => style.id === route.style) || matches[0];
  renderChooser(matches, active);
  const state = galleryState('styles',active?.id || '',true);
  lastGalleryState.set('styles',state);
  navLink.href = urlFor(state);
  const key = 'styles/' + (active?.id || '');
  document.title = active ? `${active.name} · UI 스타일별 보기 · 링크링` : '검색 결과 · 링크링';
  if (selectedGalleryKey === key) return;
  selectedGalleryKey = key;
  const options = $('browse-options');
  const currentLink = options.querySelector('[aria-current]');
  if (currentLink && options.clientHeight) {
    const bounds = options.getBoundingClientRect();
    const row = currentLink.getBoundingClientRect();
    if (row.top < bounds.top) options.scrollTop += row.top-bounds.top;
    else if (row.bottom > bounds.bottom) options.scrollTop += row.bottom-bounds.bottom;
  }
  galleryRows = active?.screens || [];
  $('browse').dataset.selection = active?.id || '';
  $('gallery-title').textContent = active?.name || '검색 결과가 없어요';
  $('gallery-meta').textContent = active ? `${active.section} · 앱 ${new Set(galleryRows.map(shot => shot.app.id)).size}개 · 화면 ${galleryRows.length}장` : '다른 검색어로 찾아보세요.';
  $('gallery-size').hidden = !active;
  $('browse-grid').innerHTML = galleryRows.map((shot,index) => galleryCard(shot,active,index)).join('');
  galleryExtras(active);
}

function scrollToApp(focus=false) {
  const group = $('gallery-app-'+route.app);
  if (!group) return;
  group.scrollIntoView({block:'start',behavior:'instant'});
  if (focus) group.querySelector('h2').focus({preventScroll:true});
}

function followGalleryCase() {
  if (!isGallery(route.view) || route.screen || route.compare || !location.hash.startsWith('#case-')) return;
  const id = location.hash.slice(6);
  if (!galleryRows.some(shot => shot.id === id)) return;
  const opener = $('browse-grid').querySelector(`[data-inspect-card="${id}"] [data-action="inspect"]`);
  if (opener && inspection?.button !== opener) inspectScreen(opener);
}

function initBrowse() {
  // Prefer recognizable controls over broader page patterns when both apply.
  const controls = ['radio','check','dropdown','range','tabs','switch','mbti','birthday','number','sheet','picker','preview','chip'];
  const patterns = [...stylesById.values()];
  for (const shot of shots) {
    const matches = patterns.filter(pattern => pattern.screens.includes(shot));
    const control = controls.map(id => matches.find(pattern => pattern.id === id)).find(Boolean);
    const pattern = control || matches.find(match => match.references.has(shot.id)) || matches[0];
    if (pattern) appPatternTags.set(shot.id,pattern);
  }
  $('chooser-total').textContent = stylesById.size;
  fillSelect('browse-region',Object.entries(markets),'모든 지역',route.market);
  $('chooser-toggle').onclick = () => showChooser($('chooser-toggle').getAttribute('aria-expanded') !== 'true');
  $('style-chooser').addEventListener('keydown', event => {
    if (event.key === 'Escape' && $('browse').classList.contains('choosing')) {
      showChooser(false);
      $('chooser-toggle').focus();
    }
  });
  $('chooser-search').oninput = event => change({q:event.target.value});
  $('app-gallery-search').oninput = event => change({q:event.target.value,app:''},{scroll:true});
  $('browse-region').onchange = event => change({market:event.target.value,app:''},{scroll:true});
  $('gallery-size').onclick = () => {
    largeGallery = !largeGallery;
    $('browse-grid').classList.toggle('large',largeGallery);
    $('gallery-size').setAttribute('aria-pressed',String(largeGallery));
    $('gallery-size-label').textContent = largeGallery ? '기본 크기' : '크게 보기';
    if ($('browse-grid').contains(inspection?.cell || null)) placeAfterRow(inspection.grid,inspection.cell,inspection.panel,'[data-inspect-card]');
  };
  $('browse').addEventListener('click', event => {
    const link = event.target.closest('a[data-choice],a[data-gallery-app],a[data-style-tag]');
    if (link) {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.button !== 0) return;
      event.preventDefault();
      if (link.dataset.galleryApp) {
        showApp(link.dataset.galleryApp);
        return;
      }
      showChooser(false);
      change(galleryState('styles',link.dataset.styleTag || link.dataset.choice,!link.dataset.styleTag),{method:'push',scroll:true});
      if (link.dataset.styleTag || window.matchMedia('(max-width:760px)').matches) $('gallery-title').focus({preventScroll:true});
    } else if (event.target.closest('[data-clear-chooser]')) {
      change({q:'',market:''},{scroll:route.view === 'apps'});
      $(route.view === 'apps' ? 'app-gallery-search' : 'chooser-search').focus();
    }
  });
}
