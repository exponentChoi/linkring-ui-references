'use strict';

const readingTopics = {
  home: {name:'추천 홈', examples:['eundabang-ux-home','badoo-1','loveletter-1']},
  preview: {name:'프로필 편집과 미리보기', examples:['hinge-1','feeld-1','coffee-hanjan-1']},
  button: {name:'관심 보내기', examples:['hinge-4','with-jp-2','omiai-ux-button']},
  tabs: {name:'하단 탭바', examples:['bleet-1','coco-2','hinge-ux-tabs']},
  photos: {name:'프로필 사진', examples:['omiai-1','omi-1','taimi-1']},
  interests: {name:'공통 취향', examples:['wippy-1','with-jp-1','match-3']},
  answers: {name:'자기소개와 문답', examples:['willu-2','tulip-2','bumble-2']},
  mbti: {name:'MBTI', examples:['pairs-ux-mbti','afting-ux-mbti','rutmbti-ux-mbti']},
  birthday: {name:'생일과 나이', examples:['ibam-ux-birthday','chapter2-ux-birthday','sequel-ux-birthday']},
  number: {name:'키와 숫자', examples:['signalssum-ux-number','chapter2-ux-number']},
  range: {name:'선호 나이 범위', examples:['sequel-ux-range','paktor-2','shaadi-1']},
  single: {name:'라디오 버튼', examples:['hinge-ux-single','fruitz-1','tinder-1']},
  multi: {name:'체크박스', examples:['hinge-ux-multi','lex-1','tulip-1']},
  picker: {name:'선택 상자와 시트', examples:['hinge-ux-picker','omiai-2','eundabang-ux-picker']}
};

const readingCases = Object.fromEntries(Object.entries(readingTopics).map(([key, topic]) => {
  const refs = patternReferences[key] || [];
  const first = topic.examples.map(screen => refs.find(ref => ref.screen === screen) || {screen});
  return [key, [...first, ...refs.filter(ref => !topic.examples.includes(ref.screen))]];
}));

// Captions describe the visible difference to look for before opening a full screen.
const controlCaptions = {
  'hinge-4':['하트 뒤 전송 확인','사진의 하트를 누르면 댓글 입력란이 열립니다. 마지막에 Send like를 눌러 전송합니다.'],
  'with-jp-2':['등록 뒤 해제로 전환','붉은 하트로 취향을 등록하면 같은 자리에 테두리 하트와 해제 버튼이 나타납니다.'],
  'omiai-ux-button':['횟수에 따라 버튼 변경','첫 관심 뒤에는 다시 알리는 노란 버튼, 추가 전송 뒤에는 회색 버튼을 보여줍니다.'],
  'eundabang-3':['관심 표현 두 가지','상세 프로필 하단에 일반 OK와 슈퍼 OK를 나란히 놓아 보낼 방식을 고르게 합니다.'],
  'bleet-1':['아이콘과 글자 강조','다섯 탭 중 현재 위치인 홈만 진하게 표시합니다. 다른 탭의 글자도 계속 보입니다.'],
  'coco-2':['선택 탭에 배경색','세 목적지 중 라운지에만 연분홍 캡슐을 두어 현재 위치를 구분합니다.'],
  'hinge-ux-tabs':['하트 옆에 알림 수','하트 탭을 누르면 받은 관심이 열립니다. 공식 가이드는 새 관심 수를 탭 옆에 표시한다고 설명합니다.'],
  'pairs-ux-tabs':['홈 안에서 검색 전환','하단에서는 홈 아이콘을, 상단에서는 검색 글자와 밑줄을 강조합니다.'],
  'omiai-3':['아이콘만으로 탭 구분','하단에 글자 없이 아이콘 다섯 개를 놓고, 선택된 돋보기만 진하게 표시합니다.'],
  'pairs-ux-mbti':['휠에서 한 유형 선택','유형 이름을 위아래로 돌려 회색 띠에 맞춥니다. 화면에서는 ENFJ가 선택돼 있습니다.'],
  'afting-ux-mbti':['네 글자 직접 입력','ENFP를 예시로 보여주는 한 칸입니다. MBTI를 비워 둘 수 있다는 표시도 붙어 있습니다.'],
  'rutmbti-ux-mbti':['글자 쌍으로 조합','E와 I처럼 두 글자를 한 열에 놓습니다. 네 열에서 하나씩 골라 유형을 만듭니다.'],
  'emti-ux-mbti':['상대 유형으로 필터','연결 목록 위에 MBTI 필터가 있고, 각 회원 행에서는 상대의 유형을 읽을 수 있습니다.'],
  'ibam-ux-birthday':['출생연도만 입력','1996처럼 네 자리만 쓰면 됩니다. 입력칸 아래에서 신청 가능한 연도 범위를 안내합니다.'],
  'chapter2-ux-birthday':['일·월·연도를 따로 선택','세 상자가 세로로 이어집니다. 그 아래에 이 날짜로 나이를 계산한다는 안내가 붙습니다.'],
  'sequel-ux-birthday':['계산한 나이 다시 확인','생일을 고른 뒤 계산된 45세를 크게 보여줍니다. 맞으면 확인하고, 틀리면 생일을 고칩니다.'],
  'afting-ux-birthday':['생년월일 여섯 자리','한 칸에 적는 방식입니다. 숫자 예시 바로 아래에 그 값이 어떤 날짜인지 풀어 줍니다.'],
  'daydear-ux-birthday':['나이 직접 입력','나이를 적는 칸과 cm로 키를 적는 칸을 따로 둡니다. 생일 선택 단계가 없습니다.'],
  'hinge-ux-birthday':['프로필에서 생일 수정','Age 행을 열면 나이와 생일을 함께 보고, 변경 횟수 제한도 확인할 수 있습니다.'],
  'signalssum-ux-number':['단위를 붙여 직접 입력','키에는 cm와 필수 표시를, 몸무게에는 kg와 선택 표시를 붙여 두 값을 구분합니다.'],
  'chapter2-ux-number':['키 구간을 목록에서 선택','Height에서 목록을 열어 내 키가 속한 구간을 고릅니다. 목록에는 피트와 미터를 함께 씁니다.'],
  'sequel-ux-range':['두 손잡이 사이에 색 채우기','39~56을 레일 위에 쓰고 두 손잡이 사이만 보라색으로 채웁니다.'],
  'paktor-2':['범위를 행 오른쪽에 표시','나이와 키 슬라이더를 위아래로 두고, 각 행의 오른쪽에 현재 범위를 적습니다.'],
  'shaadi-1':['끝값마다 단위 표시','Min과 Max에 나이 또는 키 단위를 붙입니다. 범위를 확인한 뒤 검색을 시작합니다.'],
  'coco-1':['자동 추천과 직접 설정','연령대 옆에서 두 방식을 전환합니다. 아래 펼쳐져 있는 슬라이더는 희망 키 항목입니다.'],
  'hinge-ux-single':['원 안의 점으로 단일 선택','선택한 한 행에만 점이 생깁니다. 프로필에 공개할지는 아래의 사각 체크박스에서 따로 고릅니다.'],
  'fruitz-1':['선택한 행 전체 강조','선택한 포도 행에는 분홍 테두리를 두르고 오른쪽 원을 채웁니다.'],
  'tinder-1':['그림 타일 하나 선택','관계 목표를 이모지와 글자가 있는 여섯 타일로 보여줍니다. 선택한 목표는 프로필에도 표시됩니다.'],
  'hinge-ux-multi':['사각 체크박스 여러 개','원하는 관계 유형을 여러 개 체크합니다. 조건 밖 프로필도 볼지는 아래에서 별도로 정합니다.'],
  'lex-1':['최대 개수를 먼저 안내','최대 세 개까지 고를 수 있다고 위에 적고, 고른 행 오른쪽에 각각 체크를 표시합니다.'],
  'tulip-1':['선택된 질문에 색 채우기','중요한 질문을 여러 개 고르면 각 행의 원이 노랗게 채워져 선택한 항목이 구분됩니다.'],
  'jeevansathi-2':['분류 옆에서 복수 선택','왼쪽에서 조건 분류를 바꾸고 오른쪽에서 세부 항목을 체크합니다. 결과 수도 함께 보입니다.'],
  'hinge-ux-picker':['한 항목을 고른 뒤 적용','받은 좋아요 정렬 시트를 열어 순서를 고릅니다. 시트 맨 아래에 적용 버튼이 있습니다.'],
  'omiai-2':['아래에서 할 일 선택','대표 사진을 누르면 앨범, 촬영, 삭제가 아래에 나타납니다. 맨 밑에는 취소가 있습니다.'],
  'eundabang-ux-picker':['각 행에서 바로 선택','카드 종류마다 조건 설명과 선택 버튼을 한 줄에 묶어 원하는 항목을 고르게 합니다.']
};

const layoutStudies = {
  "eundabang-ux-home": {"box": [19, 36, 78, 86.5], "label": "카드 뒷면을 눌러 열기", "caption": "오늘 받은 인연 카드를 두 열로 놓습니다. 뒷면 한 장을 터치하면 그 사람의 프로필이 열립니다."},
  "badoo-1": {"box": [9.2, 40.5, 90, 76.7], "label": "사진 세 열로 훑기", "caption": "여러 사람의 사진을 세 열로 보여줍니다. 사진 아래의 이름과 거리를 보고 누구를 열지 고릅니다."},
  "loveletter-1": {"box": [8.1, 37.4, 91.8, 74.6], "label": "프로필을 한 줄씩 읽기", "caption": "한 사람마다 한 행을 씁니다. 원형 사진 옆에 나이, 지역, 직업과 인증 표시를 모았습니다."},
  "diamatch-2": {"box": [5, 32, 95, 87.4], "label": "다음 소개 시각과 함께 보기", "caption": "두 열의 카드 바로 위에 다음 소개까지 남은 시간을 표시해, 지금 볼 카드와 다음 추천을 구분합니다."},
  "bleet-ux-home": {"box": [14.2, 35, 86.1, 70.8], "label": "필터 아래에서 게시글 훑기", "caption": "라운지 상단에서 주제와 지역을 고르고, 그 아래에 이어지는 익명 글의 제목과 반응을 훑습니다."},
  "tinder-ux-home": {"box": [4.8, 27.5, 47.5, 83], "label": "관심 주제부터 고르기", "caption": "관계 목적과 관심사를 타일로 보여줍니다. 먼저 주제를 고른 뒤 그 주제에 참여한 사람을 봅니다."},
  "hinge-1": {"box": [24, 8, 76, 66], "label": "편집에서 View로 전환", "caption": "Edit에서는 사진 순서를 정리하고, View에서는 상대에게 보일 큰 사진과 문답의 순서를 확인합니다."},
  "feeld-1": {"box": [4.2, 15, 95.7, 55.8], "label": "대표 사진 위에서 전환", "caption": "대표 사진 바로 위에 Edit와 Preview가 나란히 있어, 편집하던 화면에서 미리보기로 바꿀 수 있습니다."},
  "coffee-hanjan-1": {"box": [16, 51, 85, 84.5], "label": "명함의 각 구역에서 수정", "caption": "기본 정보 끝과 자기소개 끝에 수정하기를 따로 두어, 명함을 읽다가 바꿀 부분을 바로 고릅니다."},
  "omiai-1": {"box": [10, 24, 87, 60], "label": "대표 아래 추가 사진 세 칸", "caption": "대표 사진을 크게 놓고 그 아래에 추가 사진 세 칸을 둡니다. 첫 빈칸의 더하기로 등록을 시작합니다."},
  "omi-1": {"box": [13, 41, 87.5, 76.5], "label": "빈칸마다 사진 소재 제안", "caption": "비어 있는 칸에 셀카, 운동, 여행 같은 소재를 아이콘으로 그려 다음에 올릴 사진을 제안합니다."},
  "taimi-1": {"box": [18.8, 47.7, 82.4, 81.1], "label": "격자 안에 대표 사진 표시", "caption": "여섯 칸 중 첫 사진에 대표 카드 표시를 붙이고 빈칸에는 더하기를 두어 추가할 위치를 보여줍니다."},
  "wippy-1": {"box": [1.5, 69, 65.9, 87.3], "label": "사진 아래 공통 취미 요약", "caption": "사진 아래에 두 사람이 함께 좋아하는 취미를 먼저 보여주고, 남은 항목은 추가 개수로 표시합니다."},
  "with-jp-1": {"box": [16.4, 73.8, 83.6, 89.8], "label": "공통점 개수부터 읽기", "caption": "공통점 구역에서 두 사람이 닮은 항목의 총개수를 먼저 보여주고, 어떤 항목인지 아래에 나열합니다."},
  "match-3": {"box": [4.5, 40.5, 96, 88.8], "label": "관심사와 다른 공통점 나누기", "caption": "공통 취미는 색이 있는 칩으로 모으고, 학력 같은 다른 공통점은 사진 아래의 목록에서 읽습니다."},
  "willu-2": {"box": [5.7, 57.3, 94.5, 84.9], "label": "주제마다 스토리카드 한 장", "caption": "관계라는 주제 아래 질문을 굵게 쓰고 답을 바로 붙여, 하나의 생각을 한 카드 안에서 읽게 합니다."},
  "tulip-2": {"box": [18, 33.7, 82.8, 69.5], "label": "한 장 안에서 문답 이어 읽기", "caption": "한 소개 안에서 굵은 질문 아래 긴 답을 붙입니다. 아래로 읽어가면서 다음 질문과 답으로 이어집니다."},
  "bumble-2": {"box": [6.1, 29, 94.5, 82.7], "label": "질문과 답 사이에 사진 넣기", "caption": "질문을 먼저 읽고 그 아래의 사진을 본 뒤, 사진 다음에 붙은 답변으로 그 장면의 의미를 읽습니다."}
};

const evidenceByScreen=new Map(Object.values(patternReferences).flat().map(ref=>[ref.screen,ref]));

function studyCard(ref) {
  const shot = shotById.get(ref.screen);
  const layout = layoutStudies[shot.id];
  const label = layout?.label || controlCaptions[shot.id]?.[0] || ref.title || shot.title;
  const caption = layout?.caption || controlCaptions[shot.id]?.[1] || ref.note || shot.note;
  const adjacent = shot.app.type.includes('인접 사례') ? ' · 인접 사례' : '';
  return `<article class="study-card" data-inspect-card="${shot.id}">
    <div class="study-byline"><strong>${escapeHTML(shot.app.name)}</strong><span>${escapeHTML(markets[shot.app.market]+adjacent)}</span></div>
    <button type="button" class="study-trigger" data-action="inspect" data-id="${shot.id}" aria-expanded="false" aria-label="${escapeHTML(shot.app.name+' '+label+' 전체 화면 펼치기')}">
      ${studyImage(shot, evidenceByScreen.get(shot.id) || ref, layout?.box, label, false)}
      <span class="study-label">${escapeHTML(label)}</span>
    </button>
    <p class="study-caption">${escapeHTML(caption)}</p>
  </article>`;
}

function studyImage(shot, ref, box, label, eager) {
  const source = box ? shot.full : ref.crop?.src || shot.thumb;
  const [left,top,right,bottom] = box || [0,0,100,100];
  const width = right-left, height = bottom-top;
  const ratio = !box && ref.crop ? ref.crop.w/ref.crop.h : (shot.width*width)/(shot.height*height);
  const css = box ? `width:${10000/width}%;height:${10000/height}%;left:${-100*left/width}%;top:${-100*top/height}%` : '';
  return `<span class="study-frame" style="--mat:${shot.mat}"><span class="study-window" style="--ratio:${ratio}">
    <img src="${escapeHTML(source)}" alt="${escapeHTML(shot.app.name+' '+label)}" style="${css}" loading="${eager?'eager':'lazy'}" decoding="async"></span>
    <span class="study-expand" aria-hidden="true">⤢</span></span>`;
}

let inspection=null;
function placeAfterRow(grid, cell, panel, selector) {
  const cards=[...grid.children].filter(node=>node.matches(selector) && !node.hidden);
  const columns=Math.max(1,getComputedStyle(grid).gridTemplateColumns.split(/\s+/).length);
  let used=0, end=null;
  for (const card of cards) {
    const span=parseInt(getComputedStyle(card).getPropertyValue('--card-span'),10) || 1;
    if (used+span>columns) {
      if (end) break;
      used=0;
    }
    used+=span;
    if (card===cell || end) end=card;
  }
  if (end && end.nextElementSibling!==panel) end.after(panel);
}
function moveToPanel(panel) {
  const rect=panel.getBoundingClientRect();
  if (rect.top<0 || rect.top+Math.min(180,rect.height)>window.innerHeight) {
    panel.scrollIntoView({block:'start',behavior:'instant'});
  }
}
function closeInspection(restoreFocus=false) {
  if (!inspection) return;
  const {panel,cell,button}=inspection;
  inspection=null;
  panel.remove();
  for (const trigger of cell.querySelectorAll('[data-action="inspect"]')) {
    trigger.setAttribute('aria-expanded','false');trigger.removeAttribute('aria-controls');
  }
  if (restoreFocus && button.isConnected) button.focus();
}
function inspectScreen(button) {
  const cell=button.closest('[data-inspect-card]');
  if (!cell) return;
  if (inspection?.cell===cell) {closeInspection(true);return;}
  closeInspection();
  const shot=shotById.get(button.dataset.id);
  const inGallery=$('browse-grid').contains(cell);
  const style=inGallery && route.view==='styles' ? stylesById.get($('browse').dataset.selection) : null;
  const ref=inGallery ? style?.references.get(shot.id) : evidenceByScreen.get(shot.id);
  const caption=ref?.title || shot.title;
  const box=(!inGallery || ref) && layoutStudies[shot.id]?.box;
  let mark='';
  if (box) {
    const [left,top,right,bottom]=box;
    mark=`<span class="original-mark mark-box" aria-hidden="true" style="left:${left}%;top:${top}%;width:${right-left}%;height:${bottom-top}%"></span>`;
  } else if (Number.isFinite(ref?.x) && Number.isFinite(ref?.y)) {
    mark=`<span class="original-mark mark-point" aria-hidden="true" style="left:${ref.x}%;top:${ref.y}%"></span>`;
  }
  const panel=document.createElement('section');
  panel.className='inline-inspector';panel.id='inline-inspector';
  panel.setAttribute('aria-labelledby','inspector-heading');
  panel.innerHTML=`<div class="inspector-bar"><strong>${escapeHTML(shot.app.name)} 전체 화면</strong><button type="button" class="small-action" data-fold>접기 <span aria-hidden="true">×</span></button></div>
    <div class="inspector-body"><div class="inspector-art" style="--mat:${shot.mat};--source-width:${shot.width}px;--original-ratio:${shot.width/shot.height}"><div class="image-scroll" role="region" aria-label="원본 이미지"><div class="original-plane">${imageTag(shot,{viewer:true})}${mark}</div></div>
      <div class="inspector-image-tools"><button type="button" class="zoom-original" aria-pressed="false">이미지 더 크게</button>
      ${mark?'<label><input type="checkbox" data-mark checked>비교 위치 표시</label>':''}</div></div>
    <div class="inspector-note"><div class="meta">${escapeHTML(shot.kind)}</div><h3 id="inspector-heading">${escapeHTML(caption)}</h3>
      <p>${escapeHTML(ref?.note || shot.note)}</p>
      ${ref?.evidence ? `<p class="source-observation">${escapeHTML(ref.evidence)}</p>` : ''}
      <div class="sources">${safeLink(ref?.page || shot.source,'공식 화면 출처')}${ref?.behaviorPage?safeLink(ref.behaviorPage,'공식 이용 안내'):''}
      ${shot.animated?safeLink(shot.image,'움직이는 공식 원본'):''}</div>
      <div class="viewer-actions">${actions(shot)}<button type="button" class="small-action" data-copy-case>이 사례 링크 복사</button></div></div></div>`;
  const grid=cell.parentElement;
  inspection={panel,cell,grid,button};
  for (const trigger of cell.querySelectorAll('[data-action="inspect"]')) {
    trigger.setAttribute('aria-expanded','true');trigger.setAttribute('aria-controls',panel.id);
  }
  placeAfterRow(grid,cell,panel,'[data-inspect-card]');
  panel.querySelector('[data-fold]').onclick=()=>closeInspection(true);
  const markControl=panel.querySelector('[data-mark]');
  if (markControl) markControl.onchange=()=>{panel.querySelector('.original-mark').hidden=!markControl.checked;};
  panel.querySelector('.zoom-original').onclick=event=>{
    const big=panel.classList.toggle('zoomed');
    event.currentTarget.textContent=big?'전체 크기에 맞추기':'이미지 더 크게';
    event.currentTarget.setAttribute('aria-pressed',String(big));
    const viewport=panel.querySelector('.image-scroll');
    viewport.tabIndex=big?0:-1;
    viewport.scrollTo(0,0);
  };
  panel.querySelector('[data-copy-case]').onclick=()=>{
    if (inGallery) copyLink(galleryState(route.view,route.view==='apps' ? shot.app.id : $('browse').dataset.selection),'case-'+shot.id);
    else copyLink({...route,screen:shot.id,compare:''});
  };
  panel.onkeydown=event=>{if(event.key==='Escape'){event.preventDefault();closeInspection(true);}};
  syncActions();moveToPanel(panel);panel.querySelector('[data-fold]').focus({preventScroll:true});
}

window.addEventListener('resize',()=>{
  if (inspection) {
    const {cell,grid,panel}=inspection;
    placeAfterRow(grid,cell,panel,'[data-inspect-card]');
  }
});
