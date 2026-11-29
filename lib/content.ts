// 사이트에 들어가는 글자(제목, 프로젝트 이름)는 이 파일에서만 고치면 된다.

/** 홈(/) 안의 섹션들. id는 주소 뒤의 #이름(예: /#about)이 된다. */
export type HomeSection = {
  id: string;
  /** 이 섹션이 화면에 보일 때 헤더 오른쪽에 뜨는 제목 (PDF 받은 뒤 확정) */
  headerTitle: string;
};

export const homeSections: HomeSection[] = [
  { id: "cover", headerTitle: "" },
  { id: "about", headerTitle: "About" },
  { id: "profile", headerTitle: "Profile" },
  { id: "index", headerTitle: "Index" },
];

/** 상세 포트폴리오 (줄기 하나~넷) */
export type Project = {
  /** 주소에 쓰이는 이름: /projects/{slug} */
  slug: string;
  /** 드롭다운에 보이는 이름 */
  menuLabel: string;
  /** 상세 페이지에서 헤더 오른쪽에 뜨는 제목 */
  headerTitle: string;
};

export const projects: Project[] = [
  { slug: "stem-1", menuLabel: "줄기 하나.", headerTitle: "줄기 하나. MEDI FOR U" },
  { slug: "stem-2", menuLabel: "줄기 둘.", headerTitle: "줄기 둘." },
  { slug: "stem-3", menuLabel: "줄기 셋.", headerTitle: "줄기 셋." },
  { slug: "stem-4", menuLabel: "줄기 넷.", headerTitle: "줄기 넷." },
];

export function findProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
