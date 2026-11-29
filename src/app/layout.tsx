import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Header from "@/components/Header";
import PageArrows from "@/components/PageArrows";
import { TitleProvider } from "@/components/TitleContext";
import "./globals.css";

// Figma 헤더 폰트: 마루 부리 (네이버, OFL). Light = 메뉴, Bold = 로고/제목
const maruBuri = localFont({
  src: [
    { path: "../fonts/MaruBuri-Light.woff2", weight: "300", style: "normal" },
    { path: "../fonts/MaruBuri-Bold.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  preload: false,
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "Ha.0's Portfolio",
  description: "덩굴처럼 생장하는 디자이너, 조하영의 UX/UI 포트폴리오",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={maruBuri.variable}>
      <body>
        <TitleProvider>
          <Header />
          <main>{children}</main>
          <PageArrows />
        </TitleProvider>
      </body>
    </html>
  );
}
