"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { projects } from "@/data/site";
import { useTitle } from "./TitleContext";

export default function Header() {
  const { title, setTitle } = useTitle();
  const [open, setOpen] = useState(false);
  const ddRef = useRef<HTMLDivElement>(null);
  const lastPointer = useRef("");
  const headerRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLParagraphElement>(null);
  const pathname = usePathname();

  // 페이지가 바뀌면 드롭다운 닫기
  useEffect(() => setOpen(false), [pathname]);

  // 자리가 모자라면 About → Profile → Contents 순서로 하나씩 숨긴다.
  // 오른쪽 제목 길이가 페이지마다 달라서, 화면 너비가 아니라 실제 글자 폭을 재서 정한다.
  useLayoutEffect(() => {
    const header = headerRef.current;
    const left = leftRef.current;
    const titleEl = titleRef.current;
    if (!header || !left || !titleEl) return;

    const fit = () => {
      const cs = getComputedStyle(header);
      const room = header.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const gap = parseFloat(cs.columnGap) || 0;
      const fits = () => left.scrollWidth + gap + titleEl.scrollWidth <= room;
      let level = 0;
      header.dataset.collapse = "0";
      while (!fits() && level < 3) {
        level += 1;
        header.dataset.collapse = String(level);
      }
      if (level === 3) setOpen(false); // Contents 까지 숨겨지면 드롭다운도 닫는다
    };

    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(header);
    document.fonts?.ready.then(fit); // 폰트가 늦게 받아지면 글자 폭이 바뀌므로 다시 잰다
    return () => ro.disconnect();
  }, [title]);

  // 상세 페이지(줄기 하나~넷)에서 화면 끝에 거의 다다르면 드롭다운을 저절로 연다.
  // 다른 프로젝트로 바로 넘어갈 수 있게 하려는 것. 다시 위로 올라가면 저절로 닫는다.
  const autoOpened = useRef(false);
  useEffect(() => {
    if (!pathname.startsWith("/projects/")) return;
    autoOpened.current = false;
    const onScroll = () => {
      const remaining = document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);
      const near = Math.max(80, window.innerHeight * 0.15); // 끝까지 화면 높이의 15% 남았을 때
      if (remaining <= near && !autoOpened.current) {
        autoOpened.current = true;
        setOpen(true);
      } else if (remaining > near * 2 && autoOpened.current) {
        // 끝 근처에서 살짝 흔들려도 열렸다 닫혔다 하지 않게 여유를 둔다
        autoOpened.current = false;
        setOpen(false);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  // 드롭다운 바깥을 누르면 닫기 (터치 환경)
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!ddRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  return (
    <header ref={headerRef} className="site-header" data-collapse="0">
      <div ref={leftRef} className="site-header__left">
        <Link href="/#home" className="site-header__logo" onClick={() => setTitle("Ha.0's Portfolio")}>
          Ha.0’s Portfolio
        </Link>
        <nav className="site-header__nav" aria-label="주요 메뉴">
          <Link href="/#about" className="nav-about" onClick={() => setTitle("About")}>About</Link>
          <Link href="/#profile" className="nav-profile" onClick={() => setTitle("Profile")}>Profile</Link>
          <div
            ref={ddRef}
            className={`dropdown nav-contents${open ? " is-open" : ""}`}
            // 마우스는 올리면 열리고, 터치는 눌러서 열고 닫는다
            onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
            onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
          >
            <button
              type="button"
              className="dropdown__trigger"
              aria-expanded={open}
              aria-haspopup="true"
              onPointerDown={(e) => (lastPointer.current = e.pointerType)}
              // 마우스는 이미 hover 로 열려 있으므로 클릭은 '열기'만, 터치/키보드는 열고 닫기
              onClick={() => setOpen((v) => (lastPointer.current === "mouse" ? true : !v))}
            >
              Contents
            </button>
            <ul className="dropdown__menu">
              <li>
                <Link href="/#index" onClick={() => { setTitle("Index"); setOpen(false); }}>Index</Link>
              </li>
              {projects.map((p) => (
                <li key={p.slug}>
                  <Link href={`/projects/${p.slug}`} onClick={() => { setTitle(p.title); setOpen(false); }}>
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>
      <p ref={titleRef} className="site-header__title" aria-live="polite">{title}</p>
    </header>
  );
}
