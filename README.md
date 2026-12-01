# 링크링 UI 레퍼런스

국내외 데이팅 앱, 소개팅 신청 서비스와 인접 사례 85곳의 실제 화면 256장을 담았습니다. [공개 갤러리](https://exponentchoi.github.io/linkring-ui-references/)

- **앱별 보기**에서 앱을 고르면 수록된 화면 전체가 원래 자료 순서로 이어집니다. 목록에서 한국어 이름과 영문 이름을 검색할 수 있습니다. [힌지 화면](https://exponentchoi.github.io/linkring-ui-references/?view=apps&app=hinge)
- **컴포넌트·UI/UX별 보기**에서 하단 탭바, 라디오 버튼, 드롭다운 등 37가지 스타일 중 하나를 고르면 해당 사례가 모두 나옵니다. 실제 조작부를 확인한 사례는 확대된 부분을 먼저 보여줍니다. [하단 탭바](https://exponentchoi.github.io/linkring-ui-references/?view=styles&style=tabs)

‘크게 보기’로 갤러리 크기를 바꿀 수 있습니다. 이미지를 누르면 같은 자리에서 원본과 공식 출처를 확인하고 해당 화면을 저장하거나 공유할 수 있습니다. 입력과 반응을 다루는 스타일에는 직접 조작할 수 있는 링크링 예시도 있습니다.

화면과 출처는 2026년 12월 1일에 확인했습니다. 스토어 소개 이미지, 공식 제품 화면, 공식 도움말과 입력 전 공개 양식을 구분합니다. 이미지의 권리는 각 서비스와 권리자에게 있습니다.

## 자료 추가와 로컬 확인

서비스와 화면은 `catalog.js`, 실제 이미지는 `images/`에서 관리합니다. 갤러리는 앱에 등록된 화면을 자동으로 나열합니다. `gallery-styles.js`에서 화면에 기록된 컴포넌트와 개별 사례를 스타일에 연결합니다. 조작부 확대 자료와 출처는 `pattern-references.js`, 화면 안의 비교 위치는 `reading.js`에 있습니다.

이 폴더의 `index.html`을 브라우저로 열어 확인할 수 있습니다. 원본은 링크링 앱 프로젝트의 `docs/ui-references/`에서 관리하며, 공개 배포 저장소의 `main` 브랜치를 GitHub Pages로 제공합니다.
