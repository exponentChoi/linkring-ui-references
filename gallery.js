'use strict';

let chooserListKey = '';
let appListScroll = 0;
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
  const thumb = route.view === 'apps' && !quick
    ? `<span class="app-choice-preview" aria-hidden="true" style="--mat:${item.screens[0].mat}"><img src="${escapeHTML(item.screens[0].thumb)}" alt="" loading="lazy" decoding="async"></span>`
    : '';
  return `<a href="${escapeHTML(url.search)}" data-choice="${item.id}" class="gallery-choice">${thumb}<span class="choice-name">${escapeHTML(item.name)}</span>${count}</a>`;
}

function showChooser(open, focus=true) {
  const options = $('browse-options');
  const mobileApps = route.view === 'apps' && window.matchMedia('(max-width:760px)').matches;
  if (mobileApps && !open && $('browse').classList.contains('choosing')) appListScroll = options.scrollTop;
  $('browse').classList.toggle('choosing', open);
  $('chooser-toggle').setAttribute('aria-expanded', String(open));
  if (open && mobileApps) {
    options.scrollTop = appListScroll;
    if (focus) $('chooser-toggle').focus({preventScroll:true});
  } else if (open && focus) {
    $('chooser-search').focus({preventScroll:true});
  }
}

function renderChooser(matches, active) {
  const byApp = route.view === 'apps';
  const key = JSON.stringify([route.view, route.q, route.market]);
  if (chooserListKey !== key) {
    chooserListKey = key;
    $('chooser-title').textContent = byApp ? '앱 목록' : 'UI 스타일';
    $('chooser-total').textContent = String(byApp ? apps.length : stylesById.size);
    $('chooser-toggle-label').textContent = byApp ? `전체 앱 ${apps.length}개` : '스타일 선택';
    $('browse-options').setAttribute('aria-label', byApp ? '선택할 앱' : '선택할 스타일');
    const search = $('chooser-search');
    search.placeholder = byApp ? '앱 이름 검색' : '스타일 검색';
    search.setAttribute('aria-label', search.placeholder);
    if (search.value !== route.q) search.value = route.q;
    $('browse-region-field').hidden = !byApp;
    $('app-search-count').hidden = !byApp || !(route.q || route.market);
    if (byApp) {
      fillSelect('browse-region', Object.entries(markets), '모든 지역', route.market);
      $('app-search-count').textContent = `검색 결과 ${matches.length}개`;
    }
    let options;
    if (!matches.length) {
      options = '<p class="chooser-empty">검색 결과가 없어요. <button type="button" data-clear-chooser>검색 초기화</button></p>';
    } else if (byApp) {
      options = matches.map(item => choiceLink(item)).join('');
    } else {
      options = Object.keys(styleSections).map(section => {
        const group = matches.filter(style => style.section === section);
        return group.length ? `<div class="style-group"><h3>${escapeHTML(section)}</h3>${group.map(item => choiceLink(item)).join('')}</div>` : '';
      }).join('');
    }
    $('browse-options').innerHTML = options;
    $('browse-options').scrollTop = 0;
    if (byApp) {
      appListScroll = 0;
      $('quick-choices').replaceChildren();
    }
  }

  if (!byApp) {
    const shortcuts = ['tabs','radio','check','mbti','birthday','grid','sheet'].map(id => matches.find(item => item.id === id)).filter(Boolean);
    const quick = active ? [active,...shortcuts.filter(item => item !== active)] : shortcuts;
    $('quick-choices').innerHTML = quick.map(item => choiceLink(item,true)).join('');
  }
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
  const wide = !style && ratio > 1.15;
  const title = closeup ? (layout?.label || controlCaptions[shot.id]?.[0] || ref.title) : shot.title;
  const art = closeup
    ? studyImage(shot,ref,layout?.box,title,index<3)
    : `<span class="gallery-original">${imageTag(shot,{original:true,eager:index<3})}</span>`;
  const appLink = style ? `<a href="${escapeHTML(urlFor(galleryState('apps',shot.app.id)).search)}" data-gallery-app="${shot.app.id}">${escapeHTML(shot.app.name)}</a><span aria-hidden="true"> · </span>` : '';
  return `<article class="gallery-card${wide?' wide-original':''}" data-inspect-card="${shot.id}">
    <button type="button" class="gallery-picture" style="--mat:${shot.mat};--media-ratio:${ratio}" data-action="inspect" data-id="${shot.id}" aria-expanded="false" aria-label="${escapeHTML(shot.app.name+' '+title+' 원본 펼치기')}">${art}</button>
    <div class="gallery-caption"><div class="gallery-byline">${appLink}${labels[shot.stage]}</div><h2>${escapeHTML(title)}</h2></div></article>`;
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

function renderBrowse() {
  const byApp = route.view === 'apps';
  const all = byApp ? appsByScreenCount : [...stylesById.values()];
  const query = normalize(route.q);
  const matches = all.filter(item => {
    if (byApp && route.market && item.market !== route.market) return false;
    const text = byApp ? [item.name,item.latin,item.type,item.market] : [item.name,item.id,item.section,item.keywords];
    return normalize(text.join(' ')).includes(query);
  });
  const activeId = byApp ? route.app : route.style;
  const active = byApp ? appById.get(activeId) || all[0] : matches.find(item => item.id === activeId) || matches[0];
  renderChooser(matches, active);
  const state = galleryState(route.view,active?.id || '',true);
  lastGalleryState.set(route.view,state);
  const navLink = document.querySelector('.primary-nav [data-view="'+route.view+'"]');
  navLink.href = urlFor(state);
  const key = route.view + '/' + (active?.id || '');
  document.title = active ? `${active.name} · ${byApp?'앱별 보기':'UI 스타일별 보기'} · 링크링` : '검색 결과 · 링크링';
  if (selectedGalleryKey === key) return;
  selectedGalleryKey = key;
  const options = $('browse-options');
  const currentLink = options.querySelector('[aria-current]');
  if (!byApp && currentLink && options.clientHeight) {
    const bounds = options.getBoundingClientRect();
    const row = currentLink.getBoundingClientRect();
    if (row.top < bounds.top) options.scrollTop += row.top-bounds.top;
    else if (row.bottom > bounds.bottom) options.scrollTop += row.bottom-bounds.bottom;
  }
  const style = byApp ? null : active;
  galleryRows = !active ? [] : byApp ? active.screens.map(screen => shotById.get(screen.id)) : active.screens;
  $('browse').dataset.selection = active?.id || '';
  $('gallery-title').textContent = active?.name || '검색 결과가 없어요';
  const detail = !active ? [] : byApp
    ? [active.latin && active.latin.toLowerCase() !== active.name.toLowerCase() ? active.latin : '',markets[active.market]]
    : [active.section, `앱 ${new Set(galleryRows.map(shot => shot.app.id)).size}개`];
  $('gallery-meta').textContent = active ? [...detail.filter(Boolean),`화면 ${galleryRows.length}장`].join(' · ') : '다른 검색어나 지역을 선택해 보세요.';
  $('gallery-size').hidden = !active;
  $('browse-grid').innerHTML = galleryRows.map((shot,index) => galleryCard(shot,style,index)).join('');
  galleryExtras(style);
}

function followGalleryCase() {
  if (!isGallery(route.view) || route.screen || route.compare || !location.hash.startsWith('#case-')) return;
  const id = location.hash.slice(6);
  if (!galleryRows.some(shot => shot.id === id)) return;
  const opener = $('browse-grid').querySelector(`[data-inspect-card="${id}"] [data-action="inspect"]`);
  if (opener && inspection?.button !== opener) inspectScreen(opener);
}

function initBrowse() {
  $('chooser-toggle').onclick = () => {
    const open = $('chooser-toggle').getAttribute('aria-expanded') !== 'true';
    if (open && route.view === 'apps' && (route.q || route.market)) change({q:'',market:''});
    showChooser(open);
  };
  $('browse').querySelector('.browse-rail').addEventListener('keydown', event => {
    if (event.key === 'Escape' && $('browse').classList.contains('choosing')) {
      showChooser(false);
      $('chooser-toggle').focus();
    }
  });
  $('chooser-search').oninput = event => {
    change({q:event.target.value});
    if (route.view === 'apps' && window.matchMedia('(max-width:760px)').matches) showChooser(true,false);
  };
  $('browse-region').onchange = event => change({market:event.target.value});
  $('gallery-size').onclick = () => {
    largeGallery = !largeGallery;
    $('browse-grid').classList.toggle('large',largeGallery);
    $('gallery-size').setAttribute('aria-pressed',String(largeGallery));
    $('gallery-size-label').textContent = largeGallery ? '기본 크기' : '크게 보기';
    if (inspection?.grid === $('browse-grid')) placeAfterRow(inspection.grid,inspection.cell,inspection.panel,'[data-inspect-card]');
  };
  $('browse').addEventListener('click', event => {
    const link = event.target.closest('a[data-choice],a[data-gallery-app]');
    if (link) {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.button !== 0) return;
      event.preventDefault();
      const state = link.dataset.galleryApp ? galleryState('apps',link.dataset.galleryApp) : galleryState(route.view,link.dataset.choice,true);
      const fromMobile = window.matchMedia('(max-width:760px)').matches;
      const changingApp = route.view === 'apps' && Boolean(link.dataset.choice);
      const title = $('gallery-title');
      const mast = document.querySelector('.masthead');
      const galleryAboveViewport = title.getBoundingClientRect().top < mast.getBoundingClientRect().bottom;
      showChooser(false);
      change(state,{method:'push',scroll:!changingApp || galleryAboveViewport});
      if (fromMobile || link.dataset.galleryApp) title.focus({preventScroll:true});
    } else if (event.target.closest('[data-clear-chooser]')) {
      change({q:'',market:''});
      $('chooser-search').focus();
    }
  });
}
