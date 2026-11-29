"use client";

// 모든 페이지 상단에 고정되는 헤더 (Figma: Component 119)
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { findProject, homeSections, projects } from "@/lib/content";
import styles from "./Header.module.css";

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [title, setTitle] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  // 오른쪽 제목: 상세 페이지면 그 프로젝트 제목, 홈이면 지금 보고 있는 섹션 제목
  useEffect(() => {
    setMenuOpen(false);
    if (!isHome) {
      const slug = pathname.split("/")[2] ?? "";
      setTitle(findProject(slug)?.headerTitle ?? "");
      return;
    }

    const titleById = new Map(homeSections.map((s) => [s.id, s.headerTitle]));
    const elements = homeSections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);

    // 화면 위쪽(헤더 바로 아래) 띠에 걸친 섹션을 "지금 보는 섹션"으로 본다
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setTitle(titleById.get(entry.target.id) ?? "");
        }
      },
      { rootMargin: "-60px 0px -70% 0px" },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname, isHome]);

  const sectionTitle = (id: string) =>
    homeSections.find((s) => s.id === id)?.headerTitle ?? "";

  return (
    <header className={styles.header}>
      <nav className={styles.left} aria-label="주요 메뉴">
        <Link href="/" className={styles.logo}>
          Ha.0’s Portfolio
        </Link>
        <Link href="/#about" className={styles.item} onClick={() => setTitle(sectionTitle("about"))}>
          About
        </Link>
        <Link href="/#profile" className={styles.item} onClick={() => setTitle(sectionTitle("profile"))}>
          Profile
        </Link>

        {/* Contents: 마우스를 올리면 드롭다운이 열린다. 휴대폰에서는 눌러서 연다. */}
        <div
          className={styles.contents}
          data-open={menuOpen}
          onMouseEnter={() => setMenuOpen(true)}
          onMouseLeave={() => setMenuOpen(false)}
        >
          <button
            type="button"
            className={styles.item}
            aria-expanded={menuOpen}
            aria-haspopup="true"
            onClick={() => setMenuOpen((v) => !v)}
          >
            Contents
          </button>
          <ul className={styles.dropdown}>
            <li>
              <Link href="/#index" onClick={() => setTitle(sectionTitle("index"))}>
                Index
              </Link>
            </li>
            {projects.map((p) => (
              <li key={p.slug}>
                <Link href={`/projects/${p.slug}`}>{p.menuLabel}</Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <p className={styles.title} aria-live="polite">
        {title}
      </p>
    </header>
  );
}
