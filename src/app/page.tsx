import IndexSection from "@/components/IndexSection";
import PageImages from "@/components/PageImages";
import { SectionTitleObserver } from "@/components/TitleContext";
import { getPage, homeSections } from "@/data/site";

const alts: Record<string, string> = {
  home: "Ha.0's Portfolio 표지",
  about: "About: 덩굴처럼 생장하는 디자이너",
  profile: "Profile: 조하영 (Jo Ha Young)",
};

export default function Home() {
  return (
    <>
      <SectionTitleObserver />
      {homeSections.map((s, i) => (
        <section key={s.id} id={s.id} data-title={s.title} className="home-section">
          {s.id === "index" ? (
            <IndexSection />
          ) : (
            // 첫 화면(표지)만 우선 로딩, 나머지는 스크롤해서 가까워지면 로딩
            <PageImages page={getPage(s.page)} alt={alts[s.id]} priorityCount={i === 0 ? 1 : 0} />
          )}
        </section>
      ))}
    </>
  );
}
