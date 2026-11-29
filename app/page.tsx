import { homeSections } from "@/lib/content";

// 홈: 표지 → 표지 설명(About) → 프로필(Profile) → 목차(Index)
// PDF를 받으면 각 섹션 안의 임시 칸을 페이지 이미지로 바꾼다.
const placeholderLabel: Record<string, string> = {
  cover: "표지",
  about: "표지 설명 (About)",
  profile: "프로필 (Profile)",
  index: "목차 (Index)",
};

export default function HomePage() {
  return (
    <>
      {homeSections.map((s) => (
        <section key={s.id} id={s.id}>
          <div className="placeholder">{placeholderLabel[s.id]} — PDF 이미지가 들어갈 자리</div>
        </section>
      ))}
    </>
  );
}
