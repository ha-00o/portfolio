import { notFound } from "next/navigation";
import { findProject, projects } from "@/lib/content";

// 상세 포트폴리오 (줄기 하나~넷)
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = findProject(slug);
  return { title: project ? `${project.headerTitle} | Ha.0’s Portfolio` : "Ha.0’s Portfolio" };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) notFound();

  return (
    <section id="top">
      <div className="placeholder">{project.headerTitle} — PDF 이미지가 들어갈 자리</div>
    </section>
  );
}
