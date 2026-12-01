'use strict';

const defaultPattern = 'mbti';
const patternTopics = {
  mbti: {name:'MBTI 선택', group:'프로필 입력', context:'프로필 편집', title:'내 MBTI는 어떻게 입력할까?', tip:'페어즈는 휠을 돌려 유형을 고르고, 애프팅은 네 글자를 직접 씁니다. 링크링 예시에서는 16개 버튼 중 하나를 누르면 프로필 행의 값이 바뀝니다.', mount:mountMbti},
  birthday: {name:'생년월일과 만 나이', group:'프로필 입력', context:'가입 시연', title:'생년월일을 만 나이로 표시하기', tip:'출생연도 한 칸, 일·월·연도 세 칸, 계산한 나이를 확인하는 화면을 비교해 보세요. 링크링 예시는 날짜 선택과 숫자 입력을 시연하며, 회원 프로필에는 본인 확인 때 받은 생년월일을 씁니다.', mount:mountBirthday},
  number: {name:'키 숫자 입력', group:'프로필 입력', context:'프로필 편집', title:'센티미터를 직접 쓸까, 키 구간을 고를까?', tip:'시그널 소개팅은 cm 단위로 입력하고 챕터 2는 목록에서 키 구간을 고릅니다. 링크링 예시에서는 숫자로 입력하거나 버튼으로 1cm씩 조절할 수 있습니다.', mount:mountNumber},
  range: {name:'선호 나이 범위', group:'프로필 입력', context:'원하는 상대', title:'두 끝점을 움직여 나이 범위 정하기', tip:'시퀄은 두 손잡이 사이에 색을 채우고, 팩터는 나이와 키 범위를 위아래에 놓습니다. 링크링 예시에서 손잡이를 움직이면 최소·최대 입력값도 바뀝니다.', mount:mountRange},
  button: {name:'버튼과 전송 상태', group:'버튼과 선택', context:'오늘의 연결고리', title:'관심을 보내면 버튼은 어떻게 바뀔까?', tip:'힌지는 하트를 누른 뒤 전송을 한 번 더 확인하고, 오미아이는 보낸 횟수에 따라 버튼 모양이 바뀝니다. 링크링 예시에서는 전송 중과 완료 상태를 직접 볼 수 있습니다.', mount:mountButton},
  single: {name:'라디오 버튼', group:'버튼과 선택', context:'프로필 편집', title:'한 가지 답만 남기는 라디오 버튼', tip:'행의 글자나 원을 눌러 보세요. 다른 답을 고르면 앞의 선택이 풀리고, 적용을 누르면 값이 반영됩니다.', mount:mountRadio},
  multi: {name:'체크박스', group:'버튼과 선택', context:'프로필 편집', title:'여러 취미를 독립적으로 고르기', tip:'여러 행을 체크한 뒤 하나만 해제해 보세요. 나머지 선택은 유지되고 선택한 개수가 바로 바뀝니다.', mount:mountChecks},
  picker: {name:'선택 상자와 하단 시트', group:'버튼과 선택', context:'프로필 편집', title:'같은 지역을 두 방식으로 선택하기', tip:'기본 선택 상자는 값을 고르면 바로 반영합니다. 하단 시트는 임시로 고른 뒤 적용하거나 취소할 수 있습니다.', mount:mountPicker},
  home: {name:'메인 화면', group:'홈과 이동', context:'오늘의 연결고리', title:'첫 화면에서 누구를 어떻게 고를까?', tip:'은하수다방은 뒤집어 보는 카드, 바두는 사진 격자, 러브레터는 한 줄 목록으로 사람을 보여줍니다. 링크링 예시에서 같은 세 사람을 카드와 목록으로 번갈아 보세요.', mount:mountHome},
  tabs: {name:'하단 탭바', group:'홈과 이동', context:'링크링', title:'현재 탭과 새 활동을 어떻게 표시할까?', tip:'블릿은 현재 탭을 진하게 표시하고, 힌지는 받은 관심 수를 하트 옆에 붙입니다. 링크링 예시에서 채팅을 읽고 투데이로 돌아와 보던 카드가 유지되는지 확인해 보세요.', mount:mountTabs}
};

function renderPatterns(key) {
  const topic=patternTopics[key];
  const groups=[...new Set(Object.values(patternTopics).map(item=>item.group))];
  const members=group=>Object.entries(patternTopics).filter(([,item])=>item.group===group);
  $('patterns').innerHTML=`<div class="pattern-layout">
    <aside class="pattern-index" aria-label="조작 유형">
      <nav class="pattern-desktop" aria-label="유형별 보기">${groups.map(group=>`<div class="pattern-group"><h2>${group}</h2>${members(group).map(([id,item])=>`<a href="?view=patterns&amp;pattern=${id}" data-pattern-link="${id}" ${id===key?'aria-current="page"':''}>${item.name}</a>`).join('')}</div>`).join('')}</nav>
      <label class="pattern-mobile">조작 유형<select id="pattern-select">${groups.map(group=>`<optgroup label="${group}">${members(group).map(([id,item])=>`<option value="${id}" ${id===key?'selected':''}>${item.name}</option>`).join('')}</optgroup>`).join('')}</select></label>
    </aside>
    <div class="pattern-body"><header class="pattern-heading"><div><h2>${topic.title}</h2><p>${topic.tip}</p></div>
      <button type="button" class="small-action topic-copy" data-action="copy">주제 링크 복사</button></header>
      <nav class="pattern-jumps" aria-label="이 주제 안에서 이동"><a href="#evidence-caption">실제 사례 보기 ↓</a><a href="#demo-caption">직접 눌러보기 ↓</a></nav>
      <div class="pattern-columns">
        <section class="evidence-section" aria-labelledby="evidence-caption"><div class="section-label"><h3 id="evidence-caption" tabindex="-1">실제 서비스 사례</h3><span class="meta" id="ref-count"></span></div>
          <div id="evidence-nav" class="evidence-nav" role="group" aria-label="사례 선택"></div><div id="evidence-panel"></div>
          <div id="evidence-compare"></div><div id="evidence-guides"></div>
        </section>
        <section class="example-section" aria-labelledby="demo-caption"><div class="section-label"><h3 id="demo-caption" tabindex="-1">링크링 조작 예시</h3><button type="button" class="quiet" id="demo-reset">다시 해보기</button></div>
          <div class="demo-device"><div class="device-bar"><span class="rings" aria-hidden="true"></span><strong>${topic.context}</strong></div>
            <div id="demo-stage" class="demo-stage"></div></div>
        </section>
      </div></div></div>`;
  const mount=()=>topic.mount($('demo-stage'));
  mount();
  $('demo-reset').addEventListener('click',()=>{mount();toast('예시를 초기 상태로 돌렸어요.');});
  $('pattern-select').addEventListener('change',event=>{
    change({pattern:event.target.value},{method:'push'});
    $('pattern-select').focus({preventScroll:true});
  });
  $('patterns').querySelector('.pattern-desktop').addEventListener('click',event=>{
    const link=event.target.closest('[data-pattern-link]');
    if (!link || event.button!==0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    change({pattern:link.dataset.patternLink},{method:'push'});
    $('patterns').querySelector('.pattern-desktop [aria-current]').focus({preventScroll:true});
  });
  mountEvidence(key);
}
function evidencePicture(media,title) {
  return `<span class="picture-plane" style="--ratio:${media.w/media.h}"><img src="${escapeHTML(media.src)}" alt="${escapeHTML(title)}" width="${media.w}" height="${media.h}" decoding="async">
    ${Number.isFinite(media.x) ? `<span class="touch-point" aria-hidden="true" style="left:${media.x}%;top:${media.y}%"></span>` : ''}</span>`;
}
function mountEvidence(key) {
  const refs=patternReferences[key];
  let position=0;
  let detail=key!=='home';
  let markVisible=true;
  $('ref-count').textContent=refs.length+'개 사례';
  $('evidence-nav').innerHTML=refs.map((ref,index)=>{
    const name=shotById.get(ref.screen).app.name;
    const duplicates=refs.filter(other=>shotById.get(other.screen).app.name===name);
    const suffix=duplicates.length>1?' '+(duplicates.indexOf(ref)+1):'';
    return `<button type="button" data-ref="${index}">${escapeHTML(name+suffix)}</button>`;
  }).join('');
  mountEvidenceCompare(refs);
  const guides=patternGuides[key] || [];
  $('evidence-guides').innerHTML=guides.map(guide=>`<details class="text-guide"><summary>${escapeHTML(guide.brand)} 공식 도움말로 보는 조작 경로</summary><p>${escapeHTML(guide.note)}</p>${safeLink(guide.page,guide.title)}</details>`).join('');
  function paint() {
    const ref=refs[position], shot=shotById.get(ref.screen);
    const clipped=detail && ref.crop;
    const media=clipped ? ref.crop : {src:shot.full,w:shot.width,h:shot.height,x:ref.x,y:ref.y};
    [...$('evidence-nav').children].forEach((button,i)=>button.setAttribute('aria-pressed',String(i===position)));
    $('evidence-panel').innerHTML=`<article class="evidence-card">
      <div class="evidence-caption"><span>${escapeHTML(shot.app.name)}${shot.app.type.includes('인접 사례')?' (인접 사례)':''} <i> / </i> ${escapeHTML(shot.kind)}</span>
        <button type="button" class="crop-switch" data-crop aria-pressed="${Boolean(clipped)}">${clipped?'전체 화면 보기':'조작부 확대'}</button></div>
      <button class="evidence-picture" type="button" data-whole="${!clipped}" data-action="open" data-id="${shot.id}" aria-label="${escapeHTML(shot.app.name+' '+ref.title+' 전체 화면 확대')}" style="--mat:${shot.mat}">
        ${evidencePicture(media,ref.title+(clipped?' 조작부 확대':''))}</button>
      <div class="evidence-text"><h4>${escapeHTML(ref.title)}</h4><p>${escapeHTML(ref.note)}</p>
        ${ref.target ? `<button type="button" class="target-key" data-marker aria-pressed="${markVisible}"><i aria-hidden="true"></i>위치 표시 <span>${escapeHTML(ref.target)}</span></button>` : ''}
        <div class="evidence-links">${safeLink(ref.page,'화면 출처')}${ref.behaviorPage ? safeLink(ref.behaviorPage,'공식 이용 안내') : ''}<button type="button" class="inline-link" data-action="open" data-id="${shot.id}">전체 화면 확대</button></div>
      </div></article>`;
    const marker=$('evidence-panel').querySelector('.touch-point');
    if (marker) {
      marker.hidden=!markVisible;
      const toggle=$('evidence-panel').querySelector('[data-marker]');
      toggle.onclick=()=>{
        markVisible=!markVisible;marker.hidden=!markVisible;toggle.setAttribute('aria-pressed',String(markVisible));
      };
    }
    $('evidence-panel').querySelector('[data-crop]').addEventListener('click',()=>{
      detail=!detail;paint();$('evidence-panel').querySelector('[data-crop]').focus({preventScroll:true});
    });
  }
  $('evidence-nav').addEventListener('click',event=>{
    const button=event.target.closest('[data-ref]');
    if (button) {position=Number(button.dataset.ref);paint();}
  });
  paint();
}
function mountEvidenceCompare(refs) {
  const panel=$('evidence-compare');
  const first=refs.slice(0,3).map(ref=>ref.screen);
  const compare=`<button type="button" class="button light ref-compare" data-action="pattern-compare" data-id="${first.join(',')}">${first.length}개 화면 나란히 비교</button>`;
  if (refs.length<=2) { panel.innerHTML=compare; return; }
  panel.innerHTML=`<details class="compare-settings"><summary>비교할 사례 고르기</summary><fieldset><legend>화면 2~3개 선택</legend>${refs.map((ref,index)=>`<label><input type="checkbox" value="${ref.screen}" ${index<3?'checked':''}>${escapeHTML(shotById.get(ref.screen).app.name)}</label>`).join('')}</fieldset></details>${compare}`;
  const inputs=[...panel.querySelectorAll('input')],button=panel.querySelector('button');
  function update() {
    const chosen=inputs.filter(input=>input.checked);
    for (const input of inputs) input.disabled=!input.checked && chosen.length===3;
    button.disabled=chosen.length<2;
    button.dataset.id=chosen.map(input=>input.value).join(',');
    button.textContent=chosen.length+'개 화면 나란히 비교';
  }
  panel.addEventListener('change',update);
  update();
}
function patternViewerNote(key,id) {
  const ref=patternReferences[key].find(item=>item.screen===id);
  if (!ref) return '';
  return `<div class="detail-block"><h4>${escapeHTML(patternTopics[key].name)} 관찰</h4><p>${escapeHTML(ref.evidence || ref.note)}</p>${ref.behaviorPage ? safeLink(ref.behaviorPage,'공식 이용 안내') : ''}</div>`;
}

function appliedValue(label,value) {
  return `<div class="applied-value"><span>${label}</span><output data-applied aria-live="polite">${escapeHTML(value)}</output></div>`;
}
function applyButton() {
  return '<button type="submit" class="demo-primary">적용</button>';
}
function choiceRow(name,label,value,control='radio',checked=false) {
  return `<label class="demo-choice"><input type="${control}" name="${name}" value="${escapeHTML(value)}" ${checked?'checked':''}><span>${escapeHTML(label)}</span></label>`;
}
function modeButton(id,label,active=false) {
  return `<button type="button" data-mode="${id}" aria-pressed="${active}">${label}</button>`;
}

function mountMbti(root) {
  const groups={
    'I 유형':['ISTJ','ISFJ','INFJ','INTJ','ISTP','ISFP','INFP','INTP'],
    'E 유형':['ESTJ','ESFJ','ENFJ','ENTJ','ESTP','ESFP','ENFP','ENTP']
  };
  let selected='INFP';
  root.innerHTML=`<section class="demo-pad"><h4>성격 유형</h4>
    <button type="button" class="demo-field-button" aria-expanded="true" aria-controls="mbti-sheet">MBTI <strong data-field-value>INFP</strong><i class="chevron" aria-hidden="true"></i></button>
    <section id="mbti-sheet" class="inline-sheet" aria-label="MBTI 선택 창"><div class="sheet-heading"><strong>MBTI 선택</strong><button type="button" class="quiet" data-dismiss>닫기</button></div>
      ${Object.entries(groups).map(([group,types])=>`<div class="mbti-group"><h5>${group}</h5><div class="mbti-grid">${types.map(type=>`<button type="button" data-type="${type}" aria-pressed="${type===selected}">${type}</button>`).join('')}</div></div>`).join('')}</section>
    ${appliedValue('프로필에 표시',selected)}</section>`;
  const sheet=root.querySelector('#mbti-sheet'), trigger=root.querySelector('.demo-field-button');
  function showSheet(open) {
    trigger.setAttribute('aria-expanded',String(open));sheet.hidden=!open;
    if (open) sheet.querySelector('[aria-pressed="true"]').focus({preventScroll:true});
    else trigger.focus({preventScroll:true});
  }
  trigger.onclick=()=>showSheet(sheet.hidden);
  sheet.querySelector('[data-dismiss]').onclick=()=>showSheet(false);
  sheet.onclick=event=>{
    const button=event.target.closest('[data-type]');if(!button)return;
    selected=button.dataset.type;
    sheet.querySelectorAll('[data-type]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
    root.querySelector('[data-applied]').textContent=selected;
    root.querySelector('[data-field-value]').textContent=selected;
    showSheet(false);
  };
  sheet.onkeydown=event=>{if(event.key==='Escape'){event.preventDefault();showSheet(false);}};
}

function seoulToday() {
  const date=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  return date.split('-').map(Number);
}
function calendarValue(raw,today) {
  if (!/^\d{8}$/.test(raw)) return null;
  const year=Number(raw.slice(0,4)),month=Number(raw.slice(4,6)),day=Number(raw.slice(6));
  const check=new Date(Date.UTC(year,month-1,day));
  if (year<1900 || check.getUTCFullYear()!==year || check.getUTCMonth()!==month-1 || check.getUTCDate()!==day) return null;
  const [y,m,d]=today;
  const age=y-year-Number(m<month || (m===month && d<day));
  return {iso:raw.slice(0,4)+'-'+raw.slice(4,6)+'-'+raw.slice(6),age};
}
function mountBirthday(root) {
  const today=seoulToday();
  const lastDay=new Date(Date.UTC(today[0]-19,today[1],0)).getUTCDate();
  const last=[today[0]-19,today[1],Math.min(today[2],lastDay)].map(n=>String(n).padStart(2,'0')).join('-');
  const sample='1998-05-12';
  let mode='date', draft=sample.replaceAll('-','');
  root.innerHTML=`<form class="demo-pad" novalidate><h4>생년월일</h4>
    <div class="demo-modes" role="group" aria-label="생년월일 입력 방식">${modeButton('date','날짜 선택기',true)}${modeButton('digits','숫자 8자리')}</div>
    <div data-birth-field></div><p class="input-feedback" id="birth-feedback" aria-live="polite"></p>
    ${applyButton()}${appliedValue('공개 프로필의 예시 나이','만 '+calendarValue(draft,today).age+'세')}</form>`;
  const form=root.querySelector('form'), slot=form.querySelector('[data-birth-field]'), feedback=form.querySelector('.input-feedback');
  function update() {
    const result=calendarValue(draft,today);
    const error=!result ? '실제 날짜를 연도, 월, 일 순서로 입력해 주세요.' : result.age<19 ? '만 19세 이상인 예시 날짜를 선택해 주세요.' : '';
    feedback.textContent=error || '입력한 날짜로 계산하면 만 '+result.age+'세예요.';
    slot.querySelector('input').setAttribute('aria-invalid',String(Boolean(error)));
    feedback.classList.toggle('error',Boolean(error));
    form.querySelector('[type="submit"]').disabled=Boolean(error);
    return !error && result;
  }
  function field() {
    const date=calendarValue(draft,today);
    slot.innerHTML=mode==='date'
      ? `<label class="input-label">예시 날짜<input type="date" min="1900-01-01" max="${last}" aria-describedby="birth-feedback" value="${date?.iso || ''}"></label>`
      : `<label class="input-label">생년월일 8자리<input type="text" inputmode="numeric" maxlength="8" autocomplete="off" aria-describedby="birth-feedback" placeholder="19980512" value="${escapeHTML(draft)}"></label>`;
    slot.querySelector('input').oninput=event=>{draft=event.target.value.replaceAll('-','');update();};
    update();
  }
  form.querySelector('.demo-modes').onclick=event=>{
    const button=event.target.closest('[data-mode]');if(!button || button.dataset.mode===mode)return;
    mode=button.dataset.mode;
    form.querySelectorAll('[data-mode]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
    if(mode==='date' && !calendarValue(draft,today)) draft='';
    field();
  };
  form.onsubmit=event=>{event.preventDefault();const result=update();if(result)form.querySelector('[data-applied]').textContent='만 '+result.age+'세';};
  field();
}
function mountNumber(root) {
  root.innerHTML=`<form class="demo-pad" novalidate><h4>키</h4><label class="input-label" for="height-value">숫자로 입력</label>
    <div class="number-field"><button type="button" data-step="-1" aria-label="키 1센티미터 줄이기">−</button>
      <div><input id="height-value" type="text" inputmode="numeric" autocomplete="off" value="172" aria-describedby="height-hint"><span>cm</span></div>
      <button type="button" data-step="1" aria-label="키 1센티미터 늘리기">+</button></div>
    <p class="input-feedback" id="height-hint" aria-live="polite">100~250cm 사이의 정수를 입력할 수 있어요.</p>
    ${applyButton()}${appliedValue('프로필에 표시','172cm')}</form>`;
  const form=root.querySelector('form'),input=form.querySelector('input'),hint=form.querySelector('.input-feedback');
  function update() {
    const value=Number(input.value);
    const good=/^\d{3}$/.test(input.value) && value>=100 && value<=250;
    input.setAttribute('aria-invalid',String(!good));
    form.querySelector('[type="submit"]').disabled=!good;
    form.querySelector('[data-step="-1"]').disabled=!good || value<=100;
    form.querySelector('[data-step="1"]').disabled=!good || value>=250;
    hint.textContent=good?'100~250cm 사이의 정수를 입력할 수 있어요.':'100~250 사이의 정수로 수정해 주세요.';
    hint.classList.toggle('error',!good);
    return good;
  }
  input.oninput=update;
  form.onclick=event=>{
    const button=event.target.closest('[data-step]');if (!button)return;
    input.value=String(Number(input.value)+Number(button.dataset.step));update();
  };
  form.onsubmit=event=>{event.preventDefault();if(update())form.querySelector('[data-applied]').textContent=Number(input.value)+'cm';};
  update();
}
function mountRange(root) {
  const min=19,max=120;
  root.innerHTML=`<form class="demo-pad" novalidate><h4>원하는 상대 나이</h4>
    <div class="range-values">${[['low','최소',26],['high','최대',35]].map(([id,text,value])=>`<label class="input-label">${text} 나이<span><input type="text" inputmode="numeric" value="${value}" data-amount="${id}" aria-describedby="age-hint">세</span></label>`).join('')}</div>
    <div class="dual-range"><div class="range-base"><i></i></div>
      <input type="range" data-handle="low" min="19" max="120" value="26" aria-label="최소 나이 손잡이">
      <input type="range" data-handle="high" min="19" max="120" value="35" aria-label="최대 나이 손잡이"></div>
    <div class="range-ends"><span>19세</span><span>120세</span></div><p class="input-feedback" id="age-hint" aria-live="polite"></p>
    ${applyButton()}${appliedValue('적용된 추천 범위','26~35세')}</form>`;
  const form=root.querySelector('form'), hint=form.querySelector('.input-feedback');
  const amounts=[...form.querySelectorAll('[data-amount]')], handles=[...form.querySelectorAll('[data-handle]')];
  function update() {
    const [low,high]=amounts.map(input=>Number(input.value));
    const validNumber=input=>/^\d{2,3}$/.test(input.value) && Number(input.value)>=min && Number(input.value)<=max;
    const inBounds=amounts.every(validNumber),ordered=inBounds && low<=high;
    hint.textContent=!inBounds?'19~120 사이의 정수를 입력해 주세요.':!ordered?'최소 나이가 최대 나이보다 커요. 두 값을 확인해 주세요.':'손잡이와 입력칸의 값이 함께 바뀝니다.';
    hint.classList.toggle('error',!ordered);
    form.querySelector('[type="submit"]').disabled=!ordered;
    amounts.forEach(input=>input.setAttribute('aria-invalid',String(!validNumber(input) || (inBounds && !ordered))));
    if (ordered) {
      handles[0].value=low;handles[1].value=high;
      handles.forEach(handle=>handle.setAttribute('aria-valuetext',handle.value+'세'));
      handles[0].setAttribute('aria-valuemax',high);handles[1].setAttribute('aria-valuemin',low);
      const bar=form.querySelector('.range-base i');
      bar.style.left=(low-min)/(max-min)*100+'%';bar.style.right=(max-high)/(max-min)*100+'%';
      handles[0].style.zIndex=low===high && high===max?'3':'1';
    }
    return ordered;
  }
  amounts.forEach(input=>{input.oninput=update;});
  form.querySelector('.dual-range').onpointerdown=event=>{
    if (event.target.matches('input') || event.button!==0) return;
    const box=form.querySelector('.range-base').getBoundingClientRect();
    const fraction=Math.max(0,Math.min(1,(event.clientX-box.left)/box.width));
    const value=Math.round(min+fraction*(max-min));
    const [low,high]=handles.map(handle=>Number(handle.value));
    const which=low===high ? Number(value>low) : Number(Math.abs(value-high)<Math.abs(value-low));
    handles[which].value=String(value);
    handles[which].dispatchEvent(new Event('input'));handles[which].focus({preventScroll:true});
  };
  handles.forEach((handle,i)=>{handle.oninput=()=>{
    const low=i===0?Math.min(Number(handle.value),Number(handles[1].value)):Number(handles[0].value);
    const high=i===1?Math.max(Number(handle.value),Number(handles[0].value)):Number(handles[1].value);
    amounts[0].value=low;amounts[1].value=high;update();
  };});
  form.onsubmit=event=>{event.preventDefault();if(update())form.querySelector('[data-applied]').textContent=Number(amounts[0].value)+'~'+Number(amounts[1].value)+'세';};
  update();
}

function mountRadio(root) {
  const values=['안 마심','가끔 마심','자주 마심'];
  root.innerHTML=`<form class="demo-pad"><fieldset><legend>음주 여부</legend><div class="choice-rows">
    ${values.map(value=>choiceRow('drinking',value,value)).join('')}</div></fieldset>
    ${applyButton()}${appliedValue('프로필에 표시','아직 선택하지 않음')}</form>`;
  const form=root.querySelector('form'),apply=form.querySelector('[type="submit"]');
  apply.disabled=true;
  form.onchange=()=>{apply.disabled=false;};
  form.onsubmit=event=>{event.preventDefault();const selected=form.elements.drinking.value;if(selected)form.querySelector('output').textContent=selected;};
}
function mountChecks(root) {
  const hobbies=['러닝','독서','영화','여행','음악','등산'];
  root.innerHTML=`<form class="demo-pad"><fieldset><legend>관심 있는 취미</legend>
    <div class="choice-rows check-grid">${hobbies.map(value=>choiceRow('hobby',value,value,'checkbox',value==='독서')).join('')}</div></fieldset>
    <p class="input-feedback" aria-live="polite"></p>${applyButton()}${appliedValue('프로필에 표시','독서')}</form>`;
  const form=root.querySelector('form');
  const values=()=>[...form.querySelectorAll('input:checked')].map(input=>input.value);
  function update() {
    const count=values().length;
    form.querySelector('.input-feedback').textContent=count ? '선택한 취미 '+count+'개' : '취미를 한 가지 이상 골라 주세요.';
    form.querySelector('[type="submit"]').disabled=!count;
  }
  form.onchange=update;
  form.onsubmit=event=>{event.preventDefault();const items=values();if(items.length)form.querySelector('output').textContent=items.join(', ');};
  update();
}
function mountPicker(root) {
  const regions=['서울','경기','인천','부산','대구','대전','광주','울산','세종','강원','충북','충남','전북','전남','경북','경남','제주'];
  let mode='native', value='서울';
  root.innerHTML=`<section class="demo-pad"><h4>거주 지역</h4>
    <div class="demo-modes" role="group" aria-label="지역 입력 방식">${modeButton('native','기본 선택 상자',true)}${modeButton('sheet','하단 선택 창')}</div>
    <div data-picker></div>${appliedValue('프로필에 표시',value)}</section>`;
  const pane=root.querySelector('[data-picker]');
  function showField() {
    root.querySelector('output').textContent=value;
    if (mode==='native') {
      pane.innerHTML=`<label class="input-label">지역<select aria-label="거주 지역">${regions.map(region=>`<option ${region===value?'selected':''}>${region}</option>`).join('')}</select></label>`;
      pane.querySelector('select').onchange=event=>{value=event.target.value;root.querySelector('output').textContent=value;};
      return;
    }
    pane.innerHTML=`<button type="button" class="demo-field-button" aria-controls="region-sheet" aria-expanded="false">지역 <strong>${value}</strong><i class="chevron" aria-hidden="true"></i></button><div id="region-sheet" hidden></div>`;
    const trigger=pane.querySelector('button'),sheet=pane.querySelector('#region-sheet');
    function close() {
      sheet.hidden=true;sheet.replaceChildren();trigger.setAttribute('aria-expanded','false');trigger.focus({preventScroll:true});
    }
    trigger.onclick=()=>{
      if (!sheet.hidden) {close();return;}
      sheet.hidden=false;trigger.setAttribute('aria-expanded','true');
      sheet.innerHTML=`<form class="inline-sheet"><fieldset><legend>지역 선택</legend><div class="region-options">${regions.map(region=>choiceRow('region',region,region,'radio',region===value)).join('')}</div></fieldset>
        <div class="sheet-actions"><button type="button" class="button light" data-cancel>취소</button>${applyButton()}</div></form>`;
      sheet.querySelector('[data-cancel]').onclick=close;
      sheet.querySelector('form').onsubmit=event=>{
        event.preventDefault();value=event.currentTarget.elements.region.value;
        root.querySelector('output').textContent=value;trigger.querySelector('strong').textContent=value;close();
      };
      sheet.onkeydown=event=>{if(event.key==='Escape'){event.preventDefault();close();}};
      sheet.querySelector('input:checked').focus({preventScroll:true});
    };
  }
  root.querySelector('.demo-modes').onclick=event=>{
    const button=event.target.closest('[data-mode]');if(!button || button.dataset.mode===mode)return;
    mode=button.dataset.mode;
    root.querySelectorAll('[data-mode]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
    showField();
  };
  showField();
}

const sampleMembers=[
  {name:'서윤',age:29,region:'서울',hobby:'독립서점',line:'주말마다 읽을 책 한 권을 고르는 걸 좋아해요.'},
  {name:'지후',age:31,region:'경기',hobby:'러닝',line:'토요일 아침에는 천천히 강변을 달려요.'},
  {name:'하린',age:28,region:'인천',hobby:'도예',line:'직접 만든 찻잔에 차를 끓여 마셔요.'}
];
function sampleCard(index) {
  const member=sampleMembers[index];
  return `<div class="sample-profile"><span class="sample-avatar tone-${index}" aria-hidden="true">${member.name[0]}</span><div><strong>${member.name}, ${member.age}</strong>
    <span>${member.region} <i></i> ${member.hobby}</span></div></div><p class="sample-line">${member.line}</p>`;
}
function mountButton(root) {
  root.innerHTML='<div class="demo-pad"><h4>오늘의 추천</h4><div data-candidate></div><p class="input-feedback" role="status"></p></div>';
  const pane=root.querySelector('[data-candidate]'),status=root.querySelector('[role="status"]');
  let index=0,pending=false;
  const sent=new Set();
  function draw() {
    pane.innerHTML=`${sampleCard(index)}<div class="send-pair"><button type="button" class="demo-primary" data-send ${sent.has(index)||pending?'disabled':''} aria-busy="${pending}">
      <span aria-hidden="true">${sent.has(index)?'♥':'♡'}</span> ${pending?'보내는 중…':sent.has(index)?'관심 보냄':'관심 있어요'}</button>
      <button type="button" class="button light" data-next ${pending?'disabled':''}>다음 프로필</button></div>`;
  }
  pane.onclick=event=>{
    if (event.target.closest('[data-send]') && !pending && !sent.has(index)) {
      pending=true;draw();status.textContent='관심을 보내는 중이에요.';
      setTimeout(()=>{
        if (!pane.isConnected) return;
        sent.add(index);pending=false;draw();
        status.textContent=sampleMembers[index].name+'에게 관심을 보냈어요.';
        if (document.activeElement===document.body && !document.querySelector('dialog[open]')) {
          pane.querySelector('[data-next]').focus({preventScroll:true});
        }
      },550);
    } else if (event.target.closest('[data-next]') && !pending) {
      index=(index+1)%sampleMembers.length;draw();status.textContent='예시 프로필 '+(index+1)+' / '+sampleMembers.length;
      pane.querySelector('[data-next]').focus({preventScroll:true});
    }
  };
  draw();
}
function mountHome(root) { mountNavigation(root,false); }
function mountTabs(root) { mountNavigation(root,true); }
function mountNavigation(root,withTabs) {
  let mode='card',index=0,tab='today',unread=true;
  const tabs=[['today','투데이'],['chat','채팅'],['mine','마이']];
  root.innerHTML=`<div class="mini-navigation"><div class="mini-screen" id="sample-tab-content"></div>${withTabs?'<div role="tablist" aria-label="예시 앱 하단 탭" class="mini-tabs"></div>':''}</div>`;
  const pane=root.querySelector('.mini-screen'),bar=root.querySelector('.mini-tabs');
  function paint() {
    if (tab==='today') {
      let body;
      if (mode==='list') {
        body=`<div class="member-list">${sampleMembers.map((m,i)=>`<button type="button" data-member="${i}"><span class="sample-avatar tone-${i}" aria-hidden="true">${m.name[0]}</span><span><strong>${m.name}, ${m.age}</strong><small>${m.region} / ${m.hobby}</small></span><span class="mini-action">보기</span></button>`).join('')}</div>`;
      } else if (index<sampleMembers.length) {
        body=`<div class="today-card"><span class="card-index">오늘 ${index+1} / ${sampleMembers.length}</span>${sampleCard(index)}</div><button type="button" class="demo-primary" data-next>다음 프로필</button>`;
      } else {
        body='<div class="sample-end"><strong>오늘의 추천을 모두 봤어요.</strong><p>다음 추천은 낮 12시 30분에 열려요.</p></div><button type="button" class="demo-primary" data-restart>오늘 본 프로필 다시 보기</button>';
      }
      pane.innerHTML=`<h4>오늘의 연결고리</h4><p class="pane-sub">예시 프로필 3명</p>${withTabs?'':`<div class="demo-modes" role="group" aria-label="추천 보기 방식">${modeButton('card','카드로 보기',mode==='card')}${modeButton('list','목록으로 보기',mode==='list')}</div>`}${body}`;
    } else if (tab==='chat') {
      pane.innerHTML=`<h4>채팅</h4><div class="sample-chat"><strong>서윤</strong><p>주말에 읽을 만한 책을 찾았어요.</p>
        ${unread?'<button type="button" class="button light" data-read>메시지 읽기</button>':'<span class="input-feedback">읽음</span>'}</div>`;
    } else {
      pane.innerHTML=`<h4>마이페이지</h4><div class="sample-my"><strong>내 프로필 확인</strong><p>프로필 수정</p><p>사진 변경</p></div>`;
    }
    if (bar) {
      bar.innerHTML=tabs.map(([id,title])=>`<button type="button" role="tab" id="sample-tab-${id}" aria-controls="sample-tab-content" data-tab="${id}" tabindex="${tab===id?0:-1}" aria-selected="${tab===id}">
        <span class="nav-icon nav-${id}" aria-hidden="true"></span><span>${title}</span>${id==='chat' && unread?'<span class="unread" aria-label="안 읽은 메시지 1개">1</span>':''}</button>`).join('');
      pane.setAttribute('role','tabpanel');pane.setAttribute('aria-labelledby','sample-tab-'+tab);
    }
  }
  pane.onclick=event=>{
    const btn=event.target.closest('button');if(!btn)return;
    let focus='';
    if (btn.hasAttribute('data-mode')) {mode=btn.dataset.mode;focus='[data-mode="'+mode+'"]';}
    else if (btn.hasAttribute('data-member')) {index=Number(btn.dataset.member);mode='card';focus='[data-next]';}
    else if (btn.hasAttribute('data-next')) {index++;focus=index<sampleMembers.length?'[data-next]':'[data-restart]';}
    else if (btn.hasAttribute('data-restart')) {index=0;focus='[data-next]';}
    else if (btn.hasAttribute('data-read')) {unread=false;}
    else return;
    paint();
    if (focus) pane.querySelector(focus)?.focus({preventScroll:true});
    else if (bar) bar.querySelector('[aria-selected="true"]').focus({preventScroll:true});
  };
  if (bar) {
    function selectTab(id) {
      tab=id;paint();bar.querySelector('[data-tab="'+id+'"]').focus({preventScroll:true});
    }
    bar.onclick=event=>{const btn=event.target.closest('[data-tab]');if(btn)selectTab(btn.dataset.tab);};
    bar.onkeydown=event=>{
      const i=tabs.findIndex(([id])=>id===tab),n=tabs.length;
      const position={ArrowLeft:(i+n-1)%n,ArrowRight:(i+1)%n,Home:0,End:n-1}[event.key];
      if (position!==undefined) {event.preventDefault();selectTab(tabs[position][0]);}
    };
  }
  paint();
}
