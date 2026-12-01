'use strict';

const patternReferences = {
  "mbti": [
    {
      "screen": "pairs-ux-mbti",
      "title": "프로필 편집에서 16가지 성격 유형 고르기",
      "note": "마이페이지에서 프로필 편집을 열고 ‘16타입 진단’을 누릅니다. 휠을 위아래로 돌려 내 유형을 회색 띠에 맞춥니다. 예시에서 선택된 값은 ENFJ입니다.",
      "evidence": "공식 도움말에 프로필 편집으로 들어가는 경로와 유형 선택 화면이 있습니다. 사용자가 알고 있는 진단 결과를 등록하는 항목입니다.",
      "page": "https://support.pairs.lv/hc/ja/articles/27615836122009",
      "target": "선택된 ENFJ 행",
      "x": 50,
      "y": 57,
      "crop": {
        "src": "images/controls/mbti-pairs.webp",
        "w": 832,
        "h": 461,
        "x": 50.06,
        "y": 50.02
      }
    },
    {
      "screen": "afting-ux-mbti",
      "title": "자기 MBTI 네 글자를 직접 적기",
      "note": "첫 화면에서 ‘무료로 프로필 등록하기’를 누르면 별명과 키 사이에 MBTI 입력칸이 나옵니다. 선택 항목이며, ENFP처럼 네 글자를 직접 씁니다.",
      "evidence": "공개 등록 창을 입력 전 상태에서 캡처했습니다. 입력칸은 네 글자까지 받고 대문자로 표시합니다.",
      "page": "https://theafting.com/",
      "target": "MBTI 직접 입력",
      "x": 50,
      "y": 50,
      "crop": {
        "src": "images/controls/mbti-afting.webp",
        "w": 748,
        "h": 368,
        "x": 50.0,
        "y": 41.3
      }
    },
    {
      "screen": "rutmbti-ux-mbti",
      "title": "두 줄의 글자 버튼으로 내 유형 조합하기",
      "note": "E와 I, S와 N, T와 F, J와 P가 각각 한 열을 이룹니다. 열마다 버튼 하나씩 눌러 네 글자를 조합합니다. 아래에는 ‘내 MBTI를 모르겠어요’도 있습니다.",
      "evidence": "성격 유형 기록 앱의 스토어 예시입니다. 글자를 고르기 전의 버튼 배열을 보여줍니다.",
      "page": "https://apps.apple.com/kr/app/%EB%84%88-t%EC%95%BC-%E3%85%8B%E3%85%8B-rut-mbti-%EC%84%B1%EA%B2%A9-%EC%9C%A0%ED%98%95-%EC%86%8C%EA%B0%9C/id6550894925",
      "target": "첫 번째 열의 I 버튼",
      "x": 29,
      "y": 63,
      "crop": {
        "src": "images/controls/mbti-rutmbti.webp",
        "w": 487,
        "h": 370,
        "x": 20.02,
        "y": 71.97
      }
    },
    {
      "screen": "emti-ux-mbti",
      "title": "연결할 상대의 MBTI 필터 열기",
      "note": "연결 탭에서 MBTI 필터를 눌러 상대의 성격 유형을 고릅니다. 아래 회원 목록에서는 각 사람의 유형과 연결 버튼을 함께 볼 수 있습니다.",
      "evidence": "성격 유형 커뮤니티가 등록한 스토어 화면입니다. 닫힌 필터와 회원 목록을 볼 수 있고, 서비스 설명에서 상대 유형을 고르는 기능을 확인할 수 있습니다.",
      "page": "https://apps.apple.com/kr/app/%EC%97%A0%ED%8B%B0-mbti-%EC%84%B1%EA%B2%A9%EC%9C%A0%ED%98%95-%EC%BB%A4%EB%AE%A4%EB%8B%88%ED%8B%B0/id6810621955",
      "target": "상대 MBTI 필터",
      "x": 22,
      "y": 34,
      "crop": {
        "src": "images/controls/mbti-emti.webp",
        "w": 604,
        "h": 285,
        "x": 19.33,
        "y": 35.58
      }
    }
  ],
  "birthday": [
    {
      "screen": "chapter2-ux-birthday",
      "title": "일·월·연도를 각각 고르는 생년월일 입력",
      "note": "생일의 일, 월, 연도를 각각 고릅니다. 모바일에서는 세 선택 상자가 세로로 쌓이고, 마지막 칸 아래에 이 날짜로 나이를 계산한다고 안내합니다.",
      "evidence": "공개 가입 양식을 입력 전에 캡처했습니다. 각 날짜 항목의 선택 상자가 닫혀 있습니다.",
      "page": "https://app.chapter2dating.app/signup",
      "target": "생일의 일 선택",
      "x": 50,
      "y": 21,
      "crop": {
        "src": "images/controls/birthday-chapter2.webp",
        "w": 720,
        "h": 477,
        "x": 50.14,
        "y": 22.46
      }
    },
    {
      "screen": "afting-ux-birthday",
      "title": "생년월일 여섯 자리를 한 칸에 입력",
      "note": "프로필 등록 창에서 생년월일 여섯 자리를 한 칸에 씁니다. 바로 아래에는 950315가 1995년 3월 15일을 뜻한다는 예시와 뒷자리 입력을 피하라는 안내가 있습니다.",
      "evidence": "공개 등록 창을 입력 전 상태에서 캡처했습니다. 950315는 입력칸에 미리 표시한 예시입니다.",
      "page": "https://theafting.com/",
      "target": "생년월일 여섯 자리",
      "x": 50,
      "y": 50,
      "crop": {
        "src": "images/controls/birthday-afting.webp",
        "w": 749,
        "h": 369,
        "x": 49.93,
        "y": 50.14
      }
    },
    {
      "screen": "sequel-ux-birthday",
      "title": "생일을 고르면 계산한 나이를 다시 확인",
      "note": "가입 중 생년월일 휠을 맞추면 계산된 나이가 아래쪽 확인 창에 뜹니다. 예시의 45세가 맞으면 보라색 버튼을 누르고, 고치려면 그 아래 Edit birthday를 선택합니다.",
      "evidence": "공식 가입 가이드는 날짜 휠 사용법을 설명합니다. 이 이미지는 날짜를 고른 다음의 나이 확인 단계입니다.",
      "page": "https://thesequelapp.freshdesk.com/support/solutions/articles/103000402692-how-to-register-on-the-site-app-",
      "target": "나이 확인 버튼",
      "x": 50,
      "y": 88,
      "crop": {
        "src": "images/controls/birthday-sequel.webp",
        "w": 1000,
        "h": 572,
        "x": 50.0,
        "y": 58.45
      }
    },
    {
      "screen": "hinge-ux-birthday",
      "title": "나이 행을 눌러 생년월일 수정",
      "note": "프로필 사진에서 연필을 누르고 My Vitals의 Age를 엽니다. 오른쪽 화면에는 나이와 생일이 함께 나오고, 하단에는 한 번만 변경할 수 있다는 확인란이 있습니다.",
      "evidence": "공식 편집 가이드의 왼쪽은 Age로 들어가는 행이고 오른쪽은 수정 화면입니다. 날짜 선택기를 펼치기 전 모습입니다.",
      "page": "https://help.hinge.co/hc/en-us/articles/360011053094-How-do-I-edit-my-profile",
      "target": "My Vitals의 Age 행",
      "x": 35,
      "y": 37,
      "crop": {
        "src": "images/controls/birthday-hinge.webp",
        "w": 446,
        "h": 278,
        "x": 45.52,
        "y": 47.48
      }
    },
    {
      "screen": "daydear-ux-birthday",
      "title": "생년월일 대신 나이를 바로 적는 칸",
      "note": "성별 아래 나이 칸에 숫자를 바로 적습니다. 그 아래에는 cm 단위가 붙은 키 입력칸이 따로 있습니다.",
      "evidence": "공개 신청 양식의 빈 나이 필드를 캡처했습니다. 나이 칸은 일반 텍스트 입력 방식입니다.",
      "page": "https://www.daydear.co.kr/apply",
      "target": "나이 직접 입력",
      "x": 50,
      "y": 44,
      "crop": {
        "src": "images/controls/birthday-daydear.webp",
        "w": 749,
        "h": 395,
        "x": 49.93,
        "y": 49.97
      }
    },
    {
      "screen": "ibam-ux-birthday",
      "title": "출생연도 네 자리만 입력",
      "note": "1대1 소개팅 신청 첫 단계에서 1996처럼 출생연도 네 자리를 씁니다. 바로 아래에 신청 가능한 연도 범위를 표시하고, 그다음에 거주 지역을 묻습니다.",
      "evidence": "공개 신청 양식을 입력 전에 캡처했습니다. 1996은 네 자리 연도의 예시입니다.",
      "page": "https://busan.ibam.kr/apply",
      "target": "출생연도 입력",
      "x": 50,
      "y": 41,
      "crop": {
        "src": "images/controls/birthday-ibam.webp",
        "w": 645,
        "h": 246,
        "x": 49.61,
        "y": 53.46
      }
    }
  ],
  "number": [
    {
      "screen": "signalssum-ux-number",
      "title": "단위를 붙인 키·몸무게 숫자 칸",
      "note": "키는 cm, 몸무게는 kg로 적습니다. 두 칸을 나란히 두고 필수인 키에는 별표를, 선택 가능한 몸무게에는 ‘선택’을 붙였습니다. 170과 65는 입력 예시입니다.",
      "evidence": "공개 등록 양식의 빈 필드를 캡처했습니다. 원본의 키 필드는 숫자 입력이며 100~250cm 범위로 설정돼 있습니다.",
      "page": "https://www.signalssum.com/register",
      "target": "키 숫자 입력",
      "x": 29,
      "y": 34,
      "crop": {
        "src": "images/controls/number-signalssum.webp",
        "w": 749,
        "h": 428,
        "x": 30.2,
        "y": 50.05
      }
    },
    {
      "screen": "chapter2-ux-number",
      "title": "키를 구간 목록에서 선택",
      "note": "Height 아래 Choose one을 열어 내 키가 속한 구간을 고릅니다. 각 구간에는 피트와 미터가 함께 적혀 있습니다.",
      "evidence": "캡처에서는 메뉴가 닫혀 있습니다. 원본 선택 목록에서 3~3.5ft 옆에 0.91~1.06m를 병기한 형식을 확인했습니다.",
      "page": "https://app.chapter2dating.app/signup",
      "target": "Height 선택 상자",
      "x": 50,
      "y": 40,
      "crop": {
        "src": "images/controls/number-chapter2.webp",
        "w": 749,
        "h": 380,
        "x": 49.93,
        "y": 50.0
      }
    }
  ],
  "range": [
    {
      "screen": "sequel-ux-range",
      "title": "두 손잡이로 만나고 싶은 나이 정하기",
      "note": "왼쪽 손잡이로 최저 나이, 오른쪽 손잡이로 최고 나이를 고릅니다. 레일 위에는 39~56이 표시되고 두 손잡이 사이만 보라색입니다. 아래 Continue로 넘어갑니다.",
      "evidence": "공식 가입 가이드와 예시 이미지에서 두 손잡이와 선택한 범위를 확인할 수 있습니다.",
      "page": "https://thesequelapp.freshdesk.com/support/solutions/articles/103000402692-how-to-register-on-the-site-app-",
      "target": "최고 나이 손잡이",
      "x": 47,
      "y": 44,
      "crop": {
        "src": "images/controls/range-sequel.webp",
        "w": 1000,
        "h": 572,
        "x": 48.95,
        "y": 50.06
      }
    },
    {
      "screen": "paktor-2",
      "title": "나이와 키 범위를 위아래에서 조정",
      "note": "필터의 Looking For 아래에서 나이와 키 범위를 각각 두 손잡이로 정합니다. 각 행 오른쪽에 22~35세와 150~170cm처럼 현재 범위가 표시됩니다.",
      "evidence": "공식 스토어의 필터 예시입니다. 나이와 키 범위가 같은 화면에 있습니다.",
      "page": "https://apps.apple.com/sg/app/paktor-dating-app-chat-meet/id654972611",
      "target": "나이 범위 오른쪽 손잡이",
      "x": 73,
      "y": 58,
      "crop": {
        "src": "images/controls/range-paktor.webp",
        "w": 576,
        "h": 329,
        "x": 71.88,
        "y": 49.85
      }
    },
    {
      "screen": "shaadi-1",
      "title": "최저·최고를 태그로 붙인 검색 범위",
      "note": "나이와 키의 두 끝값을 각각 정합니다. 레일 위에는 Min과 Max에 해당하는 값과 단위가 보이고, 아래 Search Now를 누르면 검색을 시작합니다.",
      "evidence": "스토어의 검색 조건 예시에서 나이와 키에 같은 조작 방식을 쓰는 모습이 보입니다.",
      "page": "https://apps.apple.com/in/app/shaadi-com-matrimony-app/id480093204",
      "target": "나이 범위의 최고값 손잡이",
      "x": 48,
      "y": 43,
      "crop": {
        "src": "images/controls/range-shaadi.webp",
        "w": 665,
        "h": 380,
        "x": 50.02,
        "y": 50.0
      }
    },
    {
      "screen": "coco-1",
      "title": "연령대 자동 추천과 직접 설정 전환",
      "note": "내 이상형 찾기에서 연령대 옆의 자동 추천 또는 직접 설정을 고릅니다. 이 화면에서는 자동 추천이 선택돼 있고, 아래로는 희망 키를 140~190+cm로 조절하는 슬라이더가 보입니다.",
      "evidence": "공식 예시에 펼쳐진 슬라이더는 키 항목입니다. 연령대에서는 자동 추천과 직접 설정 사이의 전환 버튼을 볼 수 있습니다.",
      "page": "https://www.cocoapp.kr/",
      "target": "연령대 직접 설정",
      "x": 85,
      "y": 13,
      "crop": {
        "src": "images/controls/range-coco.webp",
        "w": 336,
        "h": 192,
        "x": 84.38,
        "y": 49.56
      }
    }
  ],
  "button": [
    {
      "screen": "hinge-4",
      "title": "사진 하트와 전송 확정을 분리한 버튼",
      "note": "상대 사진의 하트를 누르면 같은 사진을 인용한 입력란이 열립니다. 댓글을 쓰거나 비워 둔 채 ‘Send like’를 누르면 전송됩니다.",
      "evidence": "힌지 Discover 도움말은 하트 선택과 전송 확정을 구분해 설명합니다. 그림에서 가운데 휴대폰이 확정하기 직전입니다.",
      "page": "https://help.hinge.co/hc/en-us/articles/36311592824595-Discover-Feed",
      "target": "Send like",
      "x": 58.5,
      "y": 68.7,
      "crop": {
        "src": "images/controls/button-hinge.webp",
        "w": 361,
        "h": 331,
        "x": 60.66,
        "y": 59.0
      }
    },
    {
      "screen": "eundabang-3",
      "title": "일반 OK와 슈퍼 OK를 나란히 놓은 상세 화면",
      "note": "상대의 상세 프로필에서 아래쪽 ‘OK 보내기’와 ‘슈퍼OK 보내기’ 중 관심을 보낼 방식을 고를 수 있습니다. 일반 OK에는 쪽지를 덧붙일 수 있습니다.",
      "evidence": "공식 이용가이드가 두 버튼의 차이와 상대가 수락하면 매칭된다는 흐름을 안내합니다.",
      "page": "https://www.eundabang.com/cs/guide",
      "target": "OK 보내기",
      "x": 33.6,
      "y": 85.4,
      "crop": {
        "src": "images/controls/button-eundabang.webp",
        "w": 768,
        "h": 404,
        "x": 35.0,
        "y": 71.92
      }
    },
    {
      "screen": "with-jp-2",
      "title": "등록 직후 해제 버튼으로 바뀌는 취향 카드",
      "note": "왼쪽의 붉은 하트 버튼으로 취향 카드를 등록합니다. 오른쪽 결과 화면의 같은 위치에는 테두리 하트와 ‘解除する’가 나타납니다.",
      "evidence": "위드가 공개한 안내 이미지 안에 버튼을 누르기 전후가 나란히 들어 있습니다.",
      "page": "https://with.is/groups_tab_lp",
      "target": "카드 등록",
      "x": 20.5,
      "y": 92,
      "crop": {
        "src": "images/controls/button-with-jp.webp",
        "w": 250,
        "h": 143,
        "x": 50.08,
        "y": 77.62
      }
    },
    {
      "screen": "omiai-ux-button",
      "title": "두 번째 관심 표현 뒤 회색으로 바뀌는 버튼",
      "note": "첫 관심 전송 후에는 노란 ‘みてね!’로 한 번 더 알릴 수 있습니다. 두 번째 전송까지 마치면 같은 버튼이 회색이 되고 상대의 답을 기다립니다.",
      "evidence": "오미아이 공식 도움말이 세 단계의 버튼 상태를 그림으로 비교합니다. 회색 버튼은 추가 전송을 마친 상태입니다.",
      "page": "https://support.omiai-jp.com/hc/ja/articles/52337273144345",
      "target": "추가 전송 종료",
      "x": 39,
      "y": 84.2,
      "crop": {
        "src": "images/controls/button-omiai.webp",
        "w": 474,
        "h": 261,
        "x": 28.74,
        "y": 84.93
      }
    }
  ],
  "single": [
    {
      "screen": "hinge-ux-single",
      "title": "원형 단일 선택과 공개 체크박스가 함께 있는 화면",
      "note": "세 가지 항목 중 하나를 고르면 해당 행의 원 안에 점이 생깁니다. 아래 ‘Visible on profile’ 체크박스에서 공개 여부를 따로 정하고 뒤로 가서 저장합니다.",
      "evidence": "힌지가 공개한 iOS 편집 화면에서 라디오의 보라색 선택점과 사각 체크박스를 함께 확인할 수 있습니다.",
      "page": "https://help.hinge.co/hc/en-us/articles/36311196515731-Gender-and-Sexuality-on-Profiles",
      "target": "선택된 라디오",
      "x": 91.2,
      "y": 34,
      "crop": {
        "src": "images/controls/single-hinge.webp",
        "w": 720,
        "h": 411,
        "x": 90.83,
        "y": 49.92
      }
    },
    {
      "screen": "fruitz-1",
      "title": "색이 채워지는 관계 의향 라디오",
      "note": "각 행에서 과일 아이콘과 관계 설명을 읽고 하나를 고릅니다. 선택된 포도 행에는 분홍색 테두리가 생기고 오른쪽 원이 채워집니다.",
      "evidence": "프루츠의 프랑스 App Store 예시에서 포도 한 항목만 선택되어 있고 다른 행의 원은 비어 있습니다.",
      "page": "https://apps.apple.com/fr/app/fruitz-appli-de-rencontre/id1196246520",
      "target": "포도 라디오",
      "x": 76,
      "y": 62,
      "crop": {
        "src": "images/controls/single-fruitz.webp",
        "w": 576,
        "h": 329,
        "x": 75.0,
        "y": 50.08
      }
    },
    {
      "screen": "tinder-1",
      "title": "관계 목표를 여섯 개 타일 중 하나로 선택",
      "note": "두 줄로 놓인 이모지와 설명을 보고 원하는 관계 목표 하나를 고릅니다. 이후 선택한 목표는 상대가 읽는 프로필에도 나타납니다.",
      "evidence": "틴더가 2022년에 발표한 관계 목표 화면입니다. 한 가지 고르는 기능을 큰 타일 여섯 개로 표현했습니다.",
      "page": "https://www.tinderpressroom.com/2022-12-14-Tinder-Introduces-Relationship-Goals%2C-Because-Sharing-What-You-Want-Is-Sexy",
      "target": "관계 목표 타일",
      "x": 50,
      "y": 66.5,
      "crop": {
        "src": "images/controls/single-tinder.webp",
        "w": 576,
        "h": 329,
        "x": 50.0,
        "y": 49.96
      }
    }
  ],
  "multi": [
    {
      "screen": "hinge-ux-multi",
      "title": "여러 선호 조건을 사각 체크박스로 고르기",
      "note": "관계 유형 행마다 사각 체크박스가 있어 여러 항목을 함께 고를 수 있습니다. 아래의 별도 체크박스로 조건 밖 프로필도 볼지 정한 뒤 ‘Save’를 누릅니다.",
      "evidence": "공식 도움말의 오른쪽 휴대폰에 둘 이상의 관계 유형이 동시에 체크돼 있습니다. 최상단에 저장이 있습니다.",
      "page": "https://help.hinge.co/hc/en-us/articles/360011063294-How-do-I-change-my-Preferences",
      "target": "관계 유형 체크",
      "x": 92.1,
      "y": 33,
      "crop": {
        "src": "images/controls/multi-hinge.webp",
        "w": 440,
        "h": 435,
        "x": 92.12,
        "y": 47.68
      }
    },
    {
      "screen": "lex-1",
      "title": "최대 세 개까지 고르는 체크 목록",
      "note": "선택한 행의 오른쪽 원에 체크가 생기고 다른 행의 체크도 함께 유지됩니다. 상단 문구로 최대 세 개를 고를 수 있다는 점을 먼저 알려줍니다.",
      "evidence": "렉스 스토어 화면은 체크 표시가 두 행에 동시에 들어간 상태를 보여줍니다.",
      "page": "https://apps.apple.com/us/app/lex-queer-social-lgbt-friends/id1436964232",
      "target": "선택한 행",
      "x": 77.6,
      "y": 55.1,
      "crop": {
        "src": "images/controls/multi-lex.webp",
        "w": 576,
        "h": 329,
        "x": 76.67,
        "y": 50.13
      }
    },
    {
      "screen": "tulip-1",
      "title": "질문 목록에서 내 기준을 여러 개 선택",
      "note": "주제를 바꿔가며 중요한 가치관 질문을 고릅니다. 고른 질문은 오른쪽 원이 노란색으로 채워져 여러 선택을 한 번에 확인할 수 있습니다.",
      "evidence": "튤립의 공식 스토어 화면에 원이 채워진 질문 여러 개가 함께 보이고 앱 소개에는 다섯 질문을 고르는 흐름이 나옵니다.",
      "page": "https://apps.apple.com/kr/app/%ED%8A%A4%EB%A6%BD-%EA%B0%80%EC%B9%98%EA%B4%80-%EC%86%8C%EA%B0%9C%ED%8C%85-2ulip/id1166006442",
      "target": "선택된 질문",
      "x": 77,
      "y": 47.3,
      "crop": {
        "src": "images/controls/multi-tulip.webp",
        "w": 624,
        "h": 357,
        "x": 76.04,
        "y": 50.0
      }
    },
    {
      "screen": "jeevansathi-2",
      "title": "조건 분류와 세부 체크박스를 두 열로 배치",
      "note": "학력 같은 조건 분류를 왼쪽에서 고르면 오른쪽에 세부 항목과 사각 체크박스가 나열됩니다. 같은 영역 위에서 결과 수와 선택 해제 메뉴도 확인합니다.",
      "evidence": "공식 스토어 이미지에서 분류와 개별 체크박스의 위치를 볼 수 있습니다. 여기에는 체크하기 전의 빈 사각형이 나옵니다.",
      "page": "https://apps.apple.com/in/app/jeevansathi-com-matrimony-app/id969994186",
      "target": "학력 체크박스",
      "x": 79.7,
      "y": 58.4,
      "crop": {
        "src": "images/controls/multi-jeevansathi.webp",
        "w": 576,
        "h": 329,
        "x": 78.85,
        "y": 49.91
      }
    }
  ],
  "picker": [
    {
      "screen": "hinge-ux-picker",
      "title": "받은 좋아요를 정렬하는 선택 시트",
      "note": "받은 좋아요 목록 왼쪽 위 정렬기를 누르면 아래 시트가 열립니다. 취향순 또는 최근순의 원을 고르고 시트 맨 아래에서 적용합니다.",
      "evidence": "공식 가이드의 오른쪽 예시에서는 ‘Recent’가 선택돼 있습니다. 구독 옵션에는 자물쇠가 붙어 있습니다.",
      "page": "https://help.hinge.co/hc/en-us/articles/36311632894995-Likes",
      "target": "최근순 선택",
      "x": 72.4,
      "y": 68.3,
      "crop": {
        "src": "images/controls/picker-hinge.webp",
        "w": 373,
        "h": 408,
        "x": 90.14,
        "y": 50.04
      }
    },
    {
      "screen": "omiai-2",
      "title": "사진을 누르면 뜨는 하단 작업 목록",
      "note": "대표 사진을 누르면 기존 화면이 어두워지고 앨범 선택, 촬영, 삭제가 아래에서 열립니다. 맨 밑에 있는 취소로 시트를 닫을 수 있습니다.",
      "evidence": "오미아이의 프로필 사진 등록 가이드가 대표 사진에서 이 작업 목록을 여는 순서를 보여줍니다.",
      "page": "https://support.omiai-jp.com/hc/ja/articles/35804883561241",
      "target": "앨범에서 선택",
      "x": 49.7,
      "y": 69.7,
      "crop": {
        "src": "images/controls/picker-omiai.webp",
        "w": 384,
        "h": 219,
        "x": 49.95,
        "y": 50.06
      }
    },
    {
      "screen": "eundabang-ux-picker",
      "title": "카드 종류를 한 줄씩 읽고 고르기",
      "note": "‘카드 더 받기’에서 이상형·종교 등 조건별 설명을 읽고 원하는 행의 ‘선택’을 누릅니다. 소개받은 카드는 라운지에서 확인합니다.",
      "evidence": "은하수다방 공식 이용가이드의 ‘카드 더 받기’ 이미지에는 선택 버튼이 각 항목 오른쪽에 반복됩니다.",
      "page": "https://www.eundabang.com/cs/guide",
      "target": "카드 종류 선택",
      "x": 75.2,
      "y": 31.5,
      "crop": {
        "src": "images/controls/picker-eundabang.webp",
        "w": 768,
        "h": 439,
        "x": 74.17,
        "y": 49.92
      }
    }
  ],
  "home": [
    {
      "screen": "eundabang-ux-home",
      "title": "두 열의 인연 카드를 눌러 여는 라운지",
      "note": "라운지의 홈에는 오늘 온 카드 수와 카드 뒷면이 보입니다. 카드를 한 장 누르면 상대의 상세 프로필을 확인할 수 있습니다.",
      "evidence": "공식 이용가이드의 전후 화면에서 라운지 카드 터치와 상세 프로필을 확인할 수 있습니다.",
      "page": "https://www.eundabang.com/cs/guide",
      "target": "눌러서 확인하는 인연 카드",
      "x": 68,
      "y": 70,
      "crop": {
        "src": "images/controls/home-eundabang.webp",
        "w": 768,
        "h": 380,
        "x": 66.67,
        "y": 50.0
      }
    },
    {
      "screen": "diamatch-2",
      "title": "다음 소개 시간과 함께 보는 오늘의 카드",
      "note": "홈에서 다음 소개까지 남은 시간을 먼저 읽고, 다이아몬드가 그려진 카드를 눌러 오늘 소개받은 상대를 엽니다.",
      "evidence": "개발자 등록 이미지에 두 열의 카드, 다음 소개까지의 시간, 미개봉 카드의 열기 안내가 보입니다.",
      "page": "https://apps.apple.com/kr/app/%EB%8B%A4%EC%9D%B4%EC%95%84%EB%A7%A4%EC%B9%98-%ED%94%84%EB%A6%AC%EB%AF%B8%EC%97%84-%EC%86%8C%EA%B0%9C%ED%8C%85/id1447077801",
      "target": "미개봉 소개 카드",
      "x": 71,
      "y": 75,
      "crop": {
        "src": "images/controls/home-diamatch.webp",
        "w": 624,
        "h": 357,
        "x": 69.79,
        "y": 50.07
      }
    },
    {
      "screen": "bleet-ux-home",
      "title": "주제와 지역별 글을 훑어보는 라운지 피드",
      "note": "라운지를 열면 상단에는 주제와 지역 필터, 본문에는 익명 글, 그 아래에는 사진 스토리가 이어집니다. 하단 두 번째 라운지 탭이 진하게 표시됩니다.",
      "evidence": "블릿 공식 소개에서 라운지를 익명 대화 공간으로 안내하며 스토어 예시에서 탭이 선택된 모습을 확인할 수 있습니다.",
      "page": "https://apps.apple.com/kr/app/%EB%B8%94%EB%A6%BF-%EC%86%8C%EA%B0%9C%ED%8C%85-%EC%BB%A4%EB%AE%A4%EB%8B%88%ED%8B%B0/id1522829756",
      "target": "라운지 탭",
      "x": 36,
      "y": 97.4,
      "crop": {
        "src": "images/controls/home-bleet.webp",
        "w": 624,
        "h": 357,
        "x": 37.5,
        "y": 89.75
      },
      "behaviorPage": "https://www.teambleet.com/"
    },
    {
      "screen": "badoo-1",
      "title": "세 열 사진 격자에서 한 사람 열기",
      "note": "Discover에서 여러 사람의 사진과 거리를 훑다가 사진 한 칸을 누르면 상대의 추가 사진과 정보를 볼 수 있습니다.",
      "evidence": "스토어 이미지에서 격자를, Discover 공식 도움말에서 프로필 선택 뒤 이어지는 열람 동작을 확인했습니다.",
      "page": "https://apps.apple.com/us/app/badoo-dating-meet-new-people/id351331194",
      "target": "열어볼 프로필 사진",
      "x": 50,
      "y": 48,
      "crop": {
        "src": "images/controls/home-badoo.webp",
        "w": 442,
        "h": 253,
        "x": 50.0,
        "y": 50.04
      },
      "behaviorPage": "https://support.badoo.com/hc/en-us/articles/32089604459933-Using-the-Discover-tab"
    },
    {
      "screen": "tinder-ux-home",
      "title": "탐색 타일에서 해당 주제의 프로필로",
      "note": "Explore에는 관계 목적과 관심사를 고르는 타일이 있습니다. 예시에서는 Serious Daters 타일을 열고 안내를 확인한 뒤 참여하면 해당 주제의 프로필이 보입니다.",
      "evidence": "2025년 공개한 틴더 뉴스룸 예시입니다. 공식 도움말은 하단 Explore에서 원하는 타일을 골라 탐색하는 경로를 설명합니다.",
      "page": "https://uk.tinderpressroom.com/Tinder-Takes-Loud-Looking-to-the-Next-Level-with-All-New-Explore-Features",
      "target": "Serious Daters 타일",
      "x": 9.4,
      "y": 64,
      "crop": {
        "src": "images/controls/home-tinder.webp",
        "w": 349,
        "h": 468,
        "x": 28.92,
        "y": 69.41
      },
      "behaviorPage": "https://www.help.tinder.com/hc/en-us/articles/38094560737677-Explore"
    },
    {
      "screen": "loveletter-1",
      "title": "오늘의 매칭을 한 줄씩 읽는 목록",
      "note": "상단의 오늘의 매칭이 선택된 상태에서 원형 사진, 지역, 직업, 인증 표시를 한 행씩 읽습니다. 큰 프로필 카드 한 장보다 여러 명의 기본 정보를 한눈에 볼 수 있습니다.",
      "evidence": "개발자가 올린 Google Play 화면에서 현재 메뉴와 목록 구성을 확인할 수 있습니다.",
      "page": "https://play.google.com/store/apps/details?id=com.appstard.loveletter&hl=ko&gl=KR",
      "target": "오늘의 매칭 메뉴",
      "x": 17.5,
      "y": 32,
      "crop": {
        "src": "images/controls/home-loveletter.webp",
        "w": 624,
        "h": 357,
        "x": 18.23,
        "y": 50.12
      }
    }
  ],
  "tabs": [
    {
      "screen": "bleet-1",
      "title": "다섯 목적지에서 현재 위치를 진하게 표시",
      "note": "홈, 라운지, 관심, 대화, 마이페이지를 하단 한 줄에 배치합니다. 홈을 보고 있을 때 집 아이콘과 글자를 진하게 표시하고 다른 탭은 연하게 둡니다.",
      "evidence": "홈 카드 이미지와 라운지 이미지에서 선택 표시가 첫째 칸에서 둘째 칸으로 옮겨간 모습을 대조할 수 있습니다.",
      "page": "https://apps.apple.com/kr/app/%EB%B8%94%EB%A6%BF-%EC%86%8C%EA%B0%9C%ED%8C%85-%EC%BB%A4%EB%AE%A4%EB%8B%88%ED%8B%B0/id1522829756",
      "target": "선택된 홈 탭",
      "x": 22,
      "y": 97.4,
      "crop": {
        "src": "images/controls/tabs-bleet.webp",
        "w": 650,
        "h": 183,
        "x": 22.0,
        "y": 80.01
      }
    },
    {
      "screen": "hinge-ux-tabs",
      "title": "받은 관심 탭에 숫자 배지 달기",
      "note": "하단 하트 탭을 누르면 나에게 관심을 보낸 상대가 열립니다. 새로 받은 관심 수는 탭 옆의 숫자 배지로 표시됩니다.",
      "evidence": "Likes 공식 도움말이 하트 탭과 숫자 배지의 의미를 설명하며, 예시 그림은 해당 탭을 확대해 강조합니다.",
      "page": "https://help.hinge.co/hc/en-us/articles/36311632894995-Likes",
      "target": "하단 Likes You 탭",
      "x": 30,
      "y": 86.4,
      "crop": {
        "src": "images/controls/tabs-hinge.webp",
        "w": 376,
        "h": 202,
        "x": 51.06,
        "y": 53.27
      }
    },
    {
      "screen": "pairs-ux-tabs",
      "title": "하단 홈과 그 안의 검색 탭 구분",
      "note": "왼쪽 아래 홈을 누른 뒤 상단의 검색을 고릅니다. 하단 홈 아이콘은 진한 색으로, 상단 검색은 초록색 글자와 밑줄로 각각의 선택 상태를 표시합니다.",
      "evidence": "공식 검색 도움말에 홈, 검색, 조건 조정 순서가 설명돼 있습니다. 하단의 네 목적지와 상단의 검색 탭을 같은 화면에서 확인할 수 있습니다.",
      "page": "https://support.pairs.lv/hc/ja/articles/18381217602969",
      "target": "하단 홈 탭",
      "x": 10,
      "y": 93,
      "crop": {
        "src": "images/controls/tabs-pairs.webp",
        "w": 375,
        "h": 153,
        "x": 10.0,
        "y": 62.85
      }
    },
    {
      "screen": "coco-2",
      "title": "세 목적지 중 라운지만 캡슐로 강조",
      "note": "하단 바에는 라운지·스피드·더보기가 있고, 현재 라운지 뒤에는 연분홍 캡슐이 놓입니다. 라운지 안에서는 상단 메뉴로 홈·받은·보낸·매칭을 구분합니다.",
      "evidence": "개발자가 올린 스토어 화면에 두 단계의 메뉴와 라운지 선택 표시가 함께 보입니다.",
      "page": "https://apps.apple.com/kr/app/%EC%BD%94%EC%BD%94-%EC%A7%84%EC%A7%80%ED%95%9C-%EC%97%B0%EC%95%A0%EB%A5%BC-%EC%9C%84%ED%95%9C-%EC%86%8C%EA%B0%9C%ED%8C%85/id929061828",
      "target": "선택된 라운지",
      "x": 31,
      "y": 89.6,
      "crop": {
        "src": "images/controls/tabs-coco.webp",
        "w": 650,
        "h": 184,
        "x": 31.0,
        "y": 50.03
      }
    },
    {
      "screen": "omiai-3",
      "title": "글자 없는 하단 탭에서 현재 아이콘 강조",
      "note": "오미아이의 추천 목록 예시는 아래 다섯 아이콘 중 맨 왼쪽 돋보기를 진하게 표시합니다. 위의 추천순에는 별도 밑줄을 두어 현재 목록의 정렬 위치도 알려줍니다.",
      "evidence": "공식 시작 가이드에 실린 추천 목록 예시입니다. 하단 항목은 글자 없이 아이콘으로 표시됩니다.",
      "page": "https://support.omiai-jp.com/hc/ja/articles/4407794170265",
      "target": "선택된 돋보기",
      "x": 16,
      "y": 94.4,
      "crop": {
        "src": "images/controls/tabs-omiai.webp",
        "w": 440,
        "h": 119,
        "x": 16.0,
        "y": 67.06
      }
    }
  ]
};

const patternGuides = {
  "mbti": [
    {
      "brand": "부",
      "title": "프로필 사진 아래에서 성격 검사 다시 받기",
      "note": "프로필 사진 아래의 Edit를 누르고 16 Type에서 Retake Quiz를 고르면 성격 검사를 다시 받을 수 있습니다.",
      "page": "https://boo.world/faq"
    }
  ],
  "number": [
    {
      "brand": "부",
      "title": "키 선택을 비워 프로필에서 지우기",
      "note": "키 선택 목록의 맨 위로 스크롤해 선택을 비운 뒤 Continue를 누르면 프로필에서 키 표시를 지울 수 있습니다.",
      "page": "https://boo.world/faq"
    }
  ]
};
