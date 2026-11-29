import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageImages from "@/components/PageImages";
import { SetTitle } from "@/components/TitleContext";
import { getPage, projects } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return { title: p ? `${p.name} | Ha.0's Portfolio` : "Ha.0's Portfolio" };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <article>
      <SetTitle title={project.title} />
      {/* 첫 조각만 우선 로딩, 나머지는 스크롤하며 로딩 */}
      <PageImages page={getPage(project.slug)} alt={`${project.label} ${project.name}`} priorityCount={1} />
    </article>
  );
}
