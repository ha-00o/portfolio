"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const Ctx = createContext<{ title: string; setTitle: (t: string) => void }>({
  title: "",
  setTitle: () => {},
});

export function TitleProvider({ children }: { children: ReactNode }) {
  const [title, setTitle] = useState("");
  return <Ctx.Provider value={{ title, setTitle }}>{children}</Ctx.Provider>;
}

export const useTitle = () => useContext(Ctx);

/** 상세 페이지처럼 제목이 하나로 고정된 페이지에서 사용 */
export function SetTitle({ title }: { title: string }) {
  const { setTitle } = useTitle();
  useEffect(() => setTitle(title), [title, setTitle]);
  return null;
}

/**
 * 홈에서 data-title 이 붙은 섹션들을 지켜보다가,
 * 화면 가운데를 지나는 섹션의 제목을 헤더에 띄운다.
 */
export function SectionTitleObserver() {
  const { setTitle } = useTitle();
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-title]"));
    if (!sections.length) return;
    setTitle(sections[0].dataset.title ?? "");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setTitle((e.target as HTMLElement).dataset.title ?? "");
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [setTitle]);
  return null;
}
