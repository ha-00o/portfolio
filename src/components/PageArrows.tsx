"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { projects } from "@/data/site";

/**
 * (테스트용) 화면 아래 양옆의 작은 동그라미 화살표.
 * 순서: 프로필 → 줄기 하나 → 줄기 둘 → 줄기 셋 → 줄기 넷
 */
const steps = [
  { href: "/#profile", label: "Profile" },
  ...projects.map((p) => ({ href: `/projects/${p.slug}`, label: `${p.label} ${p.name}` })),
];

export default function PageArrows() {
  const pathname = usePathname();

  // 지금 몇 번째 단계인지: 상세 페이지면 그 프로젝트, 홈은 항상 '프로필' 단계로 본다
  // (스크롤 위치에 따라 화살표가 나타났다 사라지지 않게)
  const i = pathname === "/" ? 0 : steps.findIndex((s) => s.href === pathname);
  if (i < 0) return null;

  const prev = steps[i - 1];
  const next = steps[i + 1];

  return (
    <nav className="page-arrows" aria-label="이전/다음 페이지">
      {prev && (
        <Link href={prev.href} className="page-arrow page-arrow--prev" aria-label={`이전: ${prev.label}`}>
          <Arrow />
        </Link>
      )}
      {next && (
        <Link href={next.href} className="page-arrow page-arrow--next" aria-label={`다음: ${next.label}`}>
          <Arrow />
        </Link>
      )}
    </nav>
  );
}

function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
