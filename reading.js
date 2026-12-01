'use strict';

const defaultPattern = 'home';
const readingTopics = {
  home: {name:'추천 홈', group:'탐색과 반응', title:'추천을 한 장씩 열까, 여러 명을 훑어볼까?', lead:'오늘 소개할 인원이 정해져 있다면 은하수다방부터 보세요. 바두와 러브레터에서는 한눈에 볼 수 있는 사람 수와 정보량을 비교할 수 있습니다.', first:['eundabang-ux-home','badoo-1','loveletter-1']},
  preview: {name:'프로필 편집과 미리보기', group:'탐색과 반응', title:'상대에게 보일 프로필을 어디에서 확인할까?', lead:'편집하다가 공개 모습을 확인하는 흐름은 힌지와 필드를, 프로필에서 고칠 항목을 바로 찾는 흐름은 커피한잔을 보세요.', first:['hinge-1','feeld-1','coffee-hanjan-1']},
  button: {name:'관심 보내기', group:'탐색과 반응', title:'하트를 누르면 바로 보낼까, 한 번 더 확인할까?', lead:'관심을 보내는 순간은 힌지에서, 누른 뒤 버튼이 어떻게 바뀌는지는 위드와 오미아이에서 비교해 보세요.', first:['hinge-4','with-jp-2','omiai-ux-button']},
  tabs: {name:'하단 탭바', group:'탐색과 반응', title:'현재 위치와 새 소식을 탭바에 어떻게 표시할까?', lead:'블릿은 현재 탭의 아이콘과 글자를 진하게 표시합니다. 코코의 캡슐 강조와 힌지의 받은 관심 배지를 함께 보세요.', first:['bleet-1','coco-2','hinge-ux-tabs']},
  photos: {name:'프로필 사진', group:'프로필 구성', title:'첫 사진과 비어 있는 사진 칸을 어떻게 보여줄까?', lead:'어떤 사진이 대표인지 보려면 오미아이와 타이미를, 무엇을 올릴지 알려주는 빈칸을 보려면 오미를 참고하세요.', first:['omiai-1','omi-1','taimi-1']},
  interests: {name:'공통 취향', group:'프로필 구성', title:'두 사람의 공통점을 어디에 놓을까?', lead:'함께 좋아하는 취미를 먼저 보여주는 위피에서 시작해, 위드의 공통점 개수와 매치의 관심사별 묶음을 비교해 보세요.', first:['wippy-1','with-jp-1','match-3']},
  answers: {name:'자기소개와 문답', group:'프로필 구성', title:'질문과 답을 어떤 호흡으로 읽게 할까?', lead:'답을 주제별 카드로 묶는 윌유, 한 질문 아래 긴 글을 읽는 튤립, 사진과 답을 함께 읽는 범블을 나란히 보세요.', first:['willu-2','tulip-2','bumble-2']},
  mbti: {name:'MBTI', group:'입력과 선택', title:'MBTI 네 글자를 쓰게 할까, 고르게 할까?', lead:'페어즈는 유형 전체를 고르고, 애프팅은 네 글자를 직접 쓰며, 너 T야?ㅋㅋ는 글자 쌍마다 하나씩 고릅니다. 사용자가 자기 유형을 얼마나 기억해야 하는지 비교해 보세요.', first:['pairs-ux-mbti','afting-ux-mbti','rutmbti-ux-mbti']},
  birthday: {name:'생일과 나이', group:'입력과 선택', title:'나이를 알려면 어디까지 입력받아야 할까?', lead:'이밤은 출생연도 한 칸, 챕터 2는 날짜 세 칸을 사용합니다. 계산된 나이를 확인하거나 고치는 단계는 시퀄에서 보세요.', first:['ibam-ux-birthday','chapter2-ux-birthday','sequel-ux-birthday']},
  number: {name:'키와 숫자', group:'입력과 선택', title:'정확한 숫자를 쓸까, 구간을 고를까?', lead:'시그널 소개팅은 필수인 키와 선택 가능한 몸무게를 나란히 둡니다. 챕터 2는 자기 키가 속한 구간을 고르게 합니다.', first:['signalssum-ux-number','chapter2-ux-number']},
  range: {name:'선호 나이 범위', group:'입력과 선택', title:'최소·최대 나이를 어디에서 읽고 바꿀까?', lead:'시퀄은 손잡이 위에 범위를, 팩터는 항목 오른쪽에 범위를 표시합니다. 각 끝값에 단위를 붙이는 예는 샤디닷컴에서 보세요.', first:['sequel-ux-range','paktor-2','shaadi-1']},
  single: {name:'라디오 버튼', group:'입력과 선택', title:'하나만 고를 수 있다는 것을 어떻게 보여줄까?', lead:'힌지의 원형 버튼, 프루츠의 강조 테두리, 틴더의 그림 타일을 비교하세요. 같은 단일 선택도 눌러야 할 영역의 크기가 다릅니다.', first:['hinge-ux-single','fruitz-1','tinder-1']},
  multi: {name:'체크박스', group:'입력과 선택', title:'여러 개를 선택한 상태는 어떻게 읽힐까?', lead:'사각 체크박스는 힌지, 선택 개수 제한은 렉스, 질문 목록에서 고른 답만 강조하는 방식은 튤립을 보세요.', first:['hinge-ux-multi','lex-1','tulip-1']},
  picker: {name:'선택 상자와 시트', group:'입력과 선택', title:'고르는 순간과 적용하는 순간을 나눌까?', lead:'힌지는 고른 뒤 적용하고 오미아이는 하단 목록에서 할 일을 고릅니다. 은하수다방은 설명 옆에 행별 선택 버튼을 둡니다.', first:['hinge-ux-picker','omiai-2','eundabang-ux-picker']}
};

const readingCases = Object.fromEntries(Object.entries(readingTopics).map(([key, topic]) => {
  const refs = patternReferences[key] || [];
  const first = topic.first.map(screen => refs.find(ref => ref.screen === screen) || {screen});
  return [key, [...first, ...refs.filter(ref => !topic.first.includes(ref.screen))]];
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

function studyCard(ref, topic = '', index = 0) {
  const shot = shotById.get(ref.screen);
  const layout = layoutStudies[shot.id];
  const label = layout?.label || controlCaptions[shot.id]?.[0] || ref.title || shot.title;
  const caption = layout?.caption || controlCaptions[shot.id]?.[1] || ref.note || shot.note;
  const adjacent = shot.app.type.includes('인접 사례') ? ' · 인접 사례' : '';
  return `<article class="study-card" data-inspect-card="${shot.id}" data-topic="${topic}">
    <div class="study-byline"><strong>${escapeHTML(shot.app.name)}</strong><span>${escapeHTML(markets[shot.app.market]+adjacent)}</span></div>
    <button type="button" class="study-trigger" data-action="inspect" data-id="${shot.id}" aria-expanded="false" aria-label="${escapeHTML(shot.app.name+' '+label+' 전체 화면 펼치기')}">
      ${studyImage(shot, evidenceByScreen.get(shot.id) || ref, layout?.box, label, topic === defaultPattern && index < 3)}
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

function readingSection(key, topic) {
  const refs = readingCases[key];
  const extra = refs.length-topic.first.length;
  const guides = patternGuides[key] || [];
  return `<section class="reading-section" id="topic-${key}" data-reading="${key}" aria-labelledby="title-${key}">
    <header class="reading-head"><div><h2 id="title-${key}" tabindex="-1">${escapeHTML(topic.title)}</h2><p>${escapeHTML(topic.lead)}</p></div></header>
    <div class="study-grid" data-study-grid>${refs.slice(0,topic.first.length).map((ref,i)=>studyCard(ref,key,i)).join('')}</div>
    <div class="reading-tools">
      ${extra ? `<button type="button" class="other-studies" data-more-studies="${key}" aria-expanded="false">다른 사례 ${extra}개 펼치기</button>` : ''}
      ${patternTopics[key] ? `<button type="button" class="try-demo" data-demo="${key}" aria-controls="practice-${key}" aria-expanded="false">링크링 예시 눌러보기</button>` : ''}
      <button type="button" class="topic-copy" data-copy-topic="${key}">주제 링크 복사</button></div>
    ${patternTopics[key] ? `<div class="practice" id="practice-${key}" hidden></div>` : ''}
    ${guides.map(guide=>`<details class="text-guide"><summary>${escapeHTML(guide.brand)} 공식 도움말로 보는 조작 경로</summary><p>${escapeHTML(guide.note)}</p>${safeLink(guide.page,guide.title)}</details>`).join('')}
  </section>`;
}

function renderReading() {
  if ($('patterns').childElementCount) return;
  const entries = Object.entries(readingTopics);
  const groups = [...new Set(entries.map(([,topic])=>topic.group))];
  function navigation() {
    return groups.map(group=>{
      const links=entries.filter(([,topic])=>topic.group===group).map(([key,topic])=>topicLink(key,topic.name));
      return `<div class="reading-group"><h3>${group}</h3>${links.join('')}</div>`;
    }).join('');
  }
  function topicLink(key,label) {
    return `<a href="?view=patterns&amp;pattern=${key}" data-jump="${key}">${escapeHTML(label)}</a>`;
  }
  $('patterns').innerHTML=`<div class="reading-layout"><aside class="reading-index">
    <nav aria-label="비교할 주제" class="reading-desktop">${navigation()}<button type="button" class="reading-top" data-reading-top>자료실 처음으로</button></nav>
    <div class="reading-mobile"><nav aria-label="바로 볼 주제">${topicLink('home','추천 홈')}${topicLink('preview','프로필 편집')}${topicLink('mbti','MBTI')}</nav>
      <details id="mobile-topics"><summary>전체 주제</summary><nav aria-label="전체 비교 주제">${navigation()}<button type="button" class="reading-top" data-reading-top>자료실 처음으로</button></nav></details></div></aside>
    <div class="reading-list">${entries.map(([key,topic])=>readingSection(key,topic)).join('')}</div></div>`;
  $('patterns').addEventListener('click',event=>{
    const node=event.target.closest('button,a');
    if (!node) return;
    if (node.dataset.jump && !event.altKey && !event.metaKey && !event.shiftKey && !event.ctrlKey) {
      event.preventDefault();jumpToReading(node.dataset.jump);
    } else if (node.dataset.moreStudies) {
      toggleStudies(node);
    } else if (node.dataset.demo) {
      togglePractice(node);
    } else if (node.dataset.copyTopic) {
      copyLink({...initial,view:'patterns',pattern:node.dataset.copyTopic});
    } else if (node.hasAttribute('data-reading-top')) {
      $('mobile-topics').open=false;menuView('patterns');$('page-title').focus({preventScroll:true});
    }
  });
  $('mobile-topics').addEventListener('keydown',event=>{
    if (event.key==='Escape') {$('mobile-topics').open=false;$('mobile-topics').querySelector('summary').focus();}
  });
  let scheduled=false;
  function updateOnScroll() {
    if (route.view!=='patterns' || scheduled) return;
    scheduled=true;
    requestAnimationFrame(()=>{
      scheduled=false;
      if (route.view!=='patterns') return;
      const offset=window.matchMedia('(max-width:880px)').matches?85:45;
      let key=defaultPattern;
      for (const section of $('patterns').querySelectorAll('[data-reading]')) {
        if (section.getBoundingClientRect().top>offset) break;
        key=section.dataset.reading;
      }
      markReading(key);
    });
  }
  window.addEventListener('scroll',updateOnScroll,{passive:true});
  markReading(defaultPattern);
}

function markReading(key) {
  if ($('patterns').dataset.active===key) return;
  $('patterns').dataset.active=key;
  for (const link of $('patterns').querySelectorAll('[data-jump]')) {
    if (link.dataset.jump===key) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}
function jumpToReading(key) {
  if (!Object.hasOwn(readingTopics,key)) return;
  $('mobile-topics').open=false;
  change({view:'patterns',pattern:key,screen:'',compare:''},{method:'push'});
  scrollReading(key,true);
}
function scrollReading(key,focus=false) {
  const section=$('topic-'+key);
  if (!section) return;
  section.scrollIntoView({block:'start',behavior:'instant'});
  if (focus) $('title-'+key).focus({preventScroll:true});
  markReading(key);
}
function toggleStudies(button,forceOpen) {
  const key=button.dataset.moreStudies;
  const topic=readingTopics[key], extras=readingCases[key].slice(topic.first.length);
  const grid=button.closest('[data-reading]').querySelector('[data-study-grid]');
  const open=forceOpen ?? button.getAttribute('aria-expanded')!=='true';
  if (open && !grid.querySelector('[data-extra]')) {
    extras.forEach(ref=>{
      grid.insertAdjacentHTML('beforeend',studyCard(ref,key));
      grid.lastElementChild.dataset.extra='';
    });
  }
  if (!open && grid.querySelector('[data-extra] [aria-expanded="true"]')) closeInspection();
  for (const card of grid.querySelectorAll('[data-extra]')) card.hidden=!open;
  if (inspection?.grid===grid) placeAfterRow(grid,inspection.cell,inspection.panel,'[data-inspect-card]');
  button.setAttribute('aria-expanded',String(open));
  button.textContent='다른 사례 '+extras.length+'개 '+(open?'접기':'펼치기');
}

let activePractice=null;
function togglePractice(button) {
  const key=button.dataset.demo, slot=$('practice-'+key);
  const open=slot.hidden;
  if (activePractice) {
    const previous=$('practice-'+activePractice);
    previous.replaceChildren();previous.hidden=true;
    $('patterns').querySelector('[data-demo="'+activePractice+'"]').setAttribute('aria-expanded','false');
    activePractice=null;
  }
  if (!open) return;
  const demo=patternTopics[key];
  slot.innerHTML=`<div class="practice-copy"><h3>${escapeHTML(demo.title)}</h3><p>${escapeHTML(demo.tip)}</p><button type="button" class="small-action" data-reset-practice>다시 해보기</button></div>
    <div class="demo-device"><div class="device-bar"><span class="rings" aria-hidden="true"></span><strong>${escapeHTML(demo.context)}</strong></div><div class="demo-stage" id="demo-stage"></div></div>`;
  activePractice=key;slot.hidden=false;button.setAttribute('aria-expanded','true');
  const mount=()=>demo.mount($('demo-stage'));
  slot.querySelector('[data-reset-practice]').onclick=()=>{mount();toast('예시를 초기 상태로 돌렸어요.');};
  mount();
  slot.scrollIntoView({block:'nearest',behavior:'instant'});
}

let inspection=null;
function placeAfterRow(grid, cell, panel, selector) {
  const cards=[...grid.children].filter(node=>node.matches(selector) && !node.hidden);
  const index=cards.indexOf(cell);
  if (index<0) return;
  const columns=Math.max(1,getComputedStyle(grid).gridTemplateColumns.split(/\s+/).length);
  const rowEnd=Math.min(cards.length, (Math.floor(index/columns)+1)*columns)-1;
  if (cards[rowEnd].nextElementSibling!==panel) cards[rowEnd].after(panel);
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
  const shot=shotById.get(button.dataset.id),key=cell.dataset.topic;
  const ref=readingCases[key]?.find(item=>item.screen===shot.id) || evidenceByScreen.get(shot.id);
  const caption=ref?.title || shot.title;
  const box=layoutStudies[shot.id]?.box;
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
    <div class="inspector-body"><div class="inspector-art" style="--mat:${shot.mat};--source-width:${shot.width}px;--original-ratio:${shot.width/shot.height}"><div class="image-scroll" role="region" aria-label="원본 이미지"><div class="original-plane">${imageTag(shot,true)}${mark}</div></div>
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
    const board=route.view==='patterns' && key;
    const state=board ? {...initial,view:'patterns',pattern:key} : {...route,screen:shot.id,compare:''};
    copyLink(state,board?'case-'+shot.id:'');
  };
  panel.onkeydown=event=>{if(event.key==='Escape'){event.preventDefault();closeInspection(true);}};
  syncActions();moveToPanel(panel);panel.querySelector('[data-fold]').focus({preventScroll:true});
}

function followReadingAddress() {
  const key=route.pattern || defaultPattern;
  scrollReading(key);
  const id=location.hash.slice(1).replace(/^case-/,'');
  if (!location.hash.startsWith('#case-') || !readingCases[key].some(ref=>ref.screen===id)) return;
  const section=$('topic-'+key);
  if (!readingTopics[key].first.includes(id)) toggleStudies(section.querySelector('[data-more-studies]'),true);
  const opener=section.querySelector('[data-inspect-card="'+id+'"] .study-trigger');
  if (opener && inspection?.button!==opener) inspectScreen(opener);
}

let directoryExpansion=null;
function closeDirectoryExpansion(restoreFocus=false) {
  if (!directoryExpansion) return;
  const {cell,panel,button}=directoryExpansion;
  if (inspection && panel.contains(inspection.cell)) closeInspection();
  panel.remove();directoryExpansion=null;
  for (const trigger of cell.querySelectorAll('[data-action="browse-app"]')) trigger.setAttribute('aria-expanded','false');
  if (restoreFocus && button.isConnected) button.focus();
}
function browseDirectory(button) {
  const cell=button.closest('.app-item');
  if (cell===directoryExpansion?.cell) {closeDirectoryExpansion(true);return;}
  closeDirectoryExpansion();
  const app=appById.get(button.dataset.id);
  const panel=document.createElement('section');
  panel.className='app-screens-panel';panel.setAttribute('aria-labelledby','app-panel-title');
  panel.innerHTML=`<div class="inspector-bar"><h3 id="app-panel-title">${escapeHTML(app.name)} 화면 ${app.screens.length}장</h3><button class="small-action" type="button" data-fold>접기 ×</button></div>
    <p class="app-panel-flow">${escapeHTML(app.flow)}</p><div class="study-grid">${app.screens.map(s=>studyCard({screen:s.id})).join('')}</div>`;
  directoryExpansion={panel,cell,button};
  for (const trigger of cell.querySelectorAll('[data-action="browse-app"]')) trigger.setAttribute('aria-expanded','true');
  placeAfterRow($('app-grid'),cell,panel,'.app-item');
  panel.querySelector('[data-fold]').onclick=()=>closeDirectoryExpansion(true);
  moveToPanel(panel);panel.querySelector('[data-fold]').focus({preventScroll:true});
}
window.addEventListener('resize',()=>{
  if (directoryExpansion) {
    const {cell,panel}=directoryExpansion;
    placeAfterRow($('app-grid'),cell,panel,'.app-item');
  }
  if (inspection) {
    const {cell,grid,panel}=inspection;
    placeAfterRow(grid,cell,panel,'[data-inspect-card]');
  }
});
