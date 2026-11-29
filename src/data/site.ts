import pages from "./pages.json";

export type Slice = { src: string; w: number; h: number; v: string };
export type PageData = { width: number; height: number; slices: Slice[] };

const pageData = pages as Record<string, PageData>;

/**
 * 오른쪽 상단에 뜨는 제목 문구는 전부 여기서 바꾼다.
 * (사용자 확인 전 임시 문구)
 */
export const homeSections = [
  { id: "home", page: "home", title: "Ha.0's Portfolio" },
  { id: "about", page: "about", title: "About" },
  { id: "profile", page: "profile", title: "Profile" },
  { id: "index", page: "index", title: "Index" },
] as const;

export const projects = [
  { slug: "medi-for-u", label: "줄기 하나.", title: "줄기 하나. MEDI FOR U", name: "메디포유 모바일 앱 디자인" },
  { slug: "korean-consumer", label: "줄기 둘.", title: "줄기 둘. 한국소비자원 리디자인", name: "한국소비자원 홈페이지 리디자인" },
  { slug: "design-dept", label: "줄기 셋.", title: "줄기 셋. 디자인학과 리디자인", name: "디자인학과 홈페이지 리디자인" },
  { slug: "graphic-designs", label: "줄기 넷.", title: "줄기 넷. Graphic Designs", name: "그래픽 디자인 작업" },
] as const;

export type Project = (typeof projects)[number];

export function getPage(name: string): PageData {
  const p = pageData[name];
  if (!p) throw new Error(`pages.json 에 '${name}' 이 없습니다`);
  return p;
}

/**
 * 목차(Index.pdf, 1920x1080) 위에 겹치는 클릭 영역.
 * 값은 PDF에서 직접 뽑은 픽셀 좌표다. (scripts/convert_pdfs.py 참고)
 * leaf: 덩굴잎 PNG가 원본 그림과 정확히 겹치는 위치
 * text: '줄기 ○.' + 프로젝트명 + 날짜를 감싸는 영역
 */
export const indexHotspots: Record<Project["slug"], {
  leaf: { src: string; x: number; y: number; w: number; h: number };
  text: { x: number; y: number; w: number; h: number };
}> = {
  "medi-for-u": {
    leaf: { src: "/home/index/leaves/stem1.png", x: 165, y: 527, w: 174, h: 213 },
    text: { x: 171, y: 818, w: 279, h: 90 },
  },
  "korean-consumer": {
    leaf: { src: "/home/index/leaves/stem2.png", x: 541, y: 415, w: 209, h: 248 },
    text: { x: 595, y: 762, w: 342, h: 90 },
  },
  "design-dept": {
    leaf: { src: "/home/index/leaves/stem3.png", x: 1009, y: 272, w: 172, h: 182 },
    text: { x: 974, y: 662, w: 318, h: 90 },
  },
  "graphic-designs": {
    leaf: { src: "/home/index/leaves/stem4.png", x: 1332, y: 681, w: 183, h: 181 },
    text: { x: 1477, y: 327, w: 202, h: 66 },
  },
};
