# Ha.0's Portfolio — 작업 인수인계

이 파일은 claude.ai 대화에서 정리한 진행상황이다. 작업을 시작하기 전에 먼저 읽을 것.

## 작업 규칙 (사용자 요청)
- 새 파일 추가나 초기 뼈대 작업은 바로 진행해도 된다.
- **이미 있는 내용을 바꾸거나 지울 때는 무엇을 바꿀지 먼저 보여주고 확인을 받은 뒤 반영한다.**
- 사용자와는 한국어로 소통한다. 코딩 초보자이므로 설명은 쉽게 한다.

## 계정 / 연결 상태 (완료)
- GitHub: `ha-00o/portfolio` (기본 브랜치 `main`). `main`에는 README.md와 이 파일만 있다.
  - **Next.js 뼈대와 헤더는 `claude/nextjs-header` 브랜치에 있다.** 이 브랜치에서 이어서 작업한다. `main`에 합치면 실제 사이트에 배포된다(합치기 전에 사용자 확인).
- Vercel: 위 저장소와 연결 완료. `main`에 push하면 자동 배포된다.
  - 주소: https://portfolio-theta-nine-rflyde6apv.vercel.app/
- Supabase: 아직 사용하지 않는다. 나중에 문의 폼, 관리자 업로드 같은 기능이 필요할 때 연결한다.
- Figma: Figma MCP로 파일 읽기가 확인되었다.

## 기술 방향 (결정됨)
- Next.js (App Router)로 만들고 Vercel에 배포한다.
- **PDF는 뷰어로 넣지 않는다.** 페이지별 고해상도 이미지(WebP/PNG)로 변환해서 화면 너비에 꽉 차게 세로로 배치한다.
  - 이유: 뷰어 툴바가 보이지 않고, 모바일에서도 안정적이며, 각 페이지를 섹션으로 다루기 쉽다(헤더 제목 연동).
- 목차의 클릭 영역(항목 제목, 덩쿨잎)은 이미지 위에 투명 링크를 절대 위치로 겹쳐 만든다.
  - 덩쿨잎은 사용자가 투명 PNG/SVG로 따로 줄 예정이다.

## 사이트 구조
- `/` 홈: 표지 → 표지 설명 → 프로필 → 목차 순서로 이어진다(PDF 2개: 홈 PDF, 목차 PDF).
- `/projects/[slug]`: 상세 포트폴리오 4개(줄기 하나~넷). 각각 PDF로 받을 예정이다.
- 모든 페이지 상단에 같은 헤더를 고정한다.

## 헤더 (Figma 컴포넌트)
- 파일: https://www.figma.com/design/VYpS50bh9vTTu6IBCUuzkj/UX-UI-%ED%8F%AC%ED%8A%B8%ED%8F%B4%EB%A6%AC%EC%98%A4-20261124?node-id=79-2601
  - fileKey `VYpS50bh9vTTu6IBCUuzkj`, 페이지 `component` (79:2601)
  - 컴포넌트 세트 `Component 119` (79:2676)
    - `속성 1=기본` (79:2677): 드롭다운이 열린 상태
    - `속성 1=베리언트2` (79:2693): 평소(닫힌) 상태
  - 1920px 기준. **구현 전에 get_design_context로 정확한 폰트, 색상, 간격을 다시 뽑을 것.**
- 스크린샷에서 확인한 내용:
  - 왼쪽: `Ha.0's Portfolio` 로고 + 메뉴 `About` · `Profile` · `Contents`
  - 오른쪽: 현재 위치 제목(예: `줄기 하나. MEDI FOR U`), 초록색 글씨
  - 흰 배경, 아래쪽에 얇은 검은 구분선, 세리프 계열 폰트
  - `Contents`는 **마우스를 올리면(hover)** 드롭다운이 열린다(열리면 Contents 글자가 회색이 된다).
    - 항목: `Index`, `줄기 하나.`, `줄기 둘.`, `줄기 셋.`, `줄기 넷.`
- 동작:
  - About / Profile / Index → 홈의 해당 섹션으로 부드럽게 스크롤한다.
  - 줄기 하나~넷 → 상세 페이지로 이동한다.
  - 오른쪽 상단 제목은 스크롤 위치(IntersectionObserver)와 클릭에 맞춰 바뀐다. 상세 페이지에서는 그 프로젝트 제목이 뜬다.

## 아직 받지 않은 것 / 정해지지 않은 것
- [ ] 홈 PDF (표지, 표지 설명, 프로필)
- [ ] 목차 PDF
- [ ] 상세 포트폴리오 PDF 4개
- [ ] 덩쿨잎 이미지(투명 배경)
- [ ] 각 섹션에서 오른쪽 상단에 띄울 제목 문구: 사용자가 PDF를 준 뒤 알려주기로 했다.

## 현재 구현 상태 (`claude/nextjs-header` 브랜치)
- Next.js 15 (App Router) + TypeScript. 스타일은 일반 CSS / CSS Modules (Tailwind 없음).
  - 실행: `npm install` 후 `npm run dev` → http://localhost:3000
- 폰트: 마루부리(Light 300, Bold 700, OFL). `app/fonts/`에 woff2로 넣고 `next/font/local`로 사용한다.
- 헤더: `components/Header.tsx`, `components/Header.module.css` — Figma 값(22px, 높이 57px, 간격 89px, 초록 `#587642`, 드롭다운 140px·반투명 흰색)을 반영했고, 화면이 작으면 비율대로 줄어든다.
  - 드롭다운: 마우스 hover로 열림, 휴대폰은 탭으로 열림. 항목 hover 시 초록색(디자인에 없던 부분, 임의로 정함).
  - 휴대폰(640px 이하)에서는 로고를 숨긴다.
  - 오른쪽 제목: 홈에서는 IntersectionObserver로 섹션을 감지, 상세 페이지에서는 프로젝트 제목.
- **글자/제목/프로젝트 이름은 `lib/content.ts` 한 곳에서 관리한다.**
  - 홈 섹션 id: `cover`, `about`(표지 설명), `profile`, `index`(목차)
  - 상세 페이지 주소는 임시로 `/projects/stem-1` ~ `stem-4`. 이름이 정해지면 바꾼다.
- 홈(`app/page.tsx`)과 상세(`app/projects/[slug]/page.tsx`)는 지금 회색 임시 칸(`.placeholder`)이다. PDF 이미지로 바꿔야 한다.
  - 이미지에는 전역 클래스 `.page-image`(너비 100%)를 쓴다.

## 다음 할 일
1. 사용자가 `pdf/` 폴더에 PDF를 넣는다. 원본 PDF를 저장소에 올릴지는 사용자에게 물어본다.
2. PDF를 페이지별 고해상도 이미지(WebP)로 변환해서 `public/`에 넣는다 (예: `public/pages/home/01.webp`).
3. 임시 칸을 이미지로 교체하고, 각 페이지가 어느 섹션인지 사용자와 맞춘다.
4. 목차 이미지 위에 투명 링크(항목 제목, 덩쿨잎)를 겹친다.
5. 섹션별 헤더 제목 문구를 받아 `lib/content.ts`에 반영한다.
6. push해서 Vercel 미리보기로 확인하고, 사용자가 좋다고 하면 `main`에 합친다.
