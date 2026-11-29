# Ha.0's Portfolio — 작업 인수인계

작업을 시작하기 전에 먼저 읽을 것. (마지막 정리: 2026-11-30)

@AGENTS.md

## 작업 규칙 (사용자 요청)
- 새 파일 추가나 초기 뼈대 작업은 바로 진행해도 된다.
- **이미 있는 내용을 바꾸거나 지울 때는 무엇을 바꿀지 먼저 보여주고 확인을 받은 뒤 반영한다.**
- 사용자와는 한국어로 소통한다. 코딩 초보자이므로 설명은 쉽게 한다.
- 배포(push)는 사용자가 요청할 때만 한다. 로컬 확인은 `npm run dev` → http://localhost:3000

## 폴더 / 계정
- 로컬: `~/Desktop/portfolio_site/`
  - `portfolio/` ← 이 저장소 (GitHub `ha-00o/portfolio`, 브랜치 `main`)
  - `pdf_file/` ← 원본 PDF (저장소 밖). `portfolio0/`에 home·about·profile·Index·end, `portfolio1~4.pdf`는 줄기 하나~넷
  - `png_file/1x/` ← 덩굴잎 원본 PNG (stem1~4)
- Vercel: `main`에 push하면 자동 배포. 주소 https://portfolio-theta-nine-rflyde6apv.vercel.app/
  - 프로젝트가 처음에 "Other"로 만들어져서 `vercel.json`에 `"framework": "nextjs"`를 넣어 두었다. 지우면 404가 난다.
- 이 컴퓨터에는 git 사용자 이름이 설정되어 있지 않다. 커밋은 `git -c user.name="ha-00o" -c user.email="ha-00o@users.noreply.github.com" commit ...`
- Supabase: 아직 사용하지 않는다(문의 폼, 관리자 업로드가 필요해지면 연결).

## 기술 구조 (완료)
- Next.js 16 (App Router), Vercel 배포.
- **PDF는 뷰어로 넣지 않고** 이미지로 변환해 화면 너비에 꽉 차게 세로로 이어 붙인다.
  - `scripts/convert_pdfs.py <pdf_file 경로>`: PDF → 여백에서 자른 조각 → `public/{home|projects}/<이름>/NN-{1440|2880}.{avif|webp}` + `src/data/pages.json`
  - 필요 패키지: pymupdf, pillow(>=11.2), numpy. 시스템 파이썬에는 없으니 venv를 만들어 설치해서 쓴다.
  - pages.json의 `v`(이미지 내용 해시)가 이미지 주소 끝 `?v=`로 붙는다. 이미지는 하루 캐시되므로, 이게 없으면 바꾼 PDF가 브라우저에 바로 안 보인다.
- 페이지
  - `/` 홈: 표지(home) → About → Profile → 목차(Index) 섹션. `src/app/page.tsx`
  - `/projects/[slug]`: medi-for-u, korean-consumer, design-dept, graphic-designs (줄기 하나~넷)
  - 목차: 덩굴 그림 위에 잎 PNG와 투명 링크를 겹침. 좌표는 `src/data/site.ts`의 `indexHotspots`(1920×1080 기준). 모바일은 가로 스크롤.
- 제목 문구(헤더 오른쪽)는 `src/data/site.ts`의 `homeSections`, `projects`에서 관리. **사용자 확정 문구다.**

## 헤더 (`src/components/Header.tsx`, 스타일은 `src/app/globals.css`)
- Figma: fileKey `VYpS50bh9vTTu6IBCUuzkj`, 컴포넌트 세트 `Component 119` (79:2676). 1920px 기준.
- 폰트: 마루 부리(`src/fonts/`, next/font/local). 로고·오른쪽 제목 Bold, 메뉴 Light.
- 크기: 글자 22px(1920 기준, 화면 비율로 줄어듦, 최소 14px / 모바일 13px). **글자 : 헤더 높이 = 1 : 2** (사용자 요청).
- 색: 제목 `#587642`, 드롭다운 열렸을 때 Contents `#b8b8b8`.
- Contents 드롭다운: 마우스 hover로 열림(터치는 탭). 흰색 60% 배경(사용자 요청, Figma는 40%), 아래 모서리 5px, 0.2초 부드럽게 내려옴.
- 자리가 모자라면 **About → Profile → Contents 순서로 숨긴다**(실제 글자 폭을 재서 판단, `data-collapse`). 로고는 항상 보인다.
- 상세 페이지에서 페이지 끝 15% 근처에 오면 드롭다운이 **자동으로 열리고**, 위로 올라가면 닫힌다.
- 오른쪽 제목은 스크롤 위치(IntersectionObserver)와 클릭에 따라 바뀐다.

## 그 밖의 기능
- (테스트용) 화면 아래 양옆 동그라미 화살표 `src/components/PageArrows.tsx`: 지름 40px, 흐릿하게.
  순서 Profile → 줄기 하나 → 둘 → 셋 → 넷. 홈에서는 항상 오른쪽(→ 줄기 하나)만 보인다.
- 링크 공유 미리보기: 제목은 "Ha.0's Portfolio"만, 설명 없음. 이미지는 end.pdf(`src/app/opengraph-image.jpg`, `twitter-image.jpg`, 1200×675).
  - 이미지에 전화번호와 이메일이 보인다는 점은 사용자에게 알렸다.

## 남은 일 / 생각해 볼 것
- [ ] 화살표는 "느낌 보기"용 테스트다. 유지할지, 디자인을 다듬을지 사용자 결정 대기.
- [ ] 휴대폰에서 제목이 긴 상세 페이지는 Contents까지 숨겨져 헤더에서 다른 프로젝트로 갈 수 없다(자동 드롭다운도 안 뜸). 필요하면 Contents를 남기고 제목을 말줄임(…)하는 방안.
- [ ] PDF를 다시 받으면: `scripts/convert_pdfs.py`로 변환 → 빌드 확인 → push. 홈 표지처럼 페이지 크기가 같으면 이미지만 덮어써진다.
