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

// 링크를 공유했을 때 미리보기에는 제목 'Ha.0's Portfolio' 와 end.pdf 이미지만 뜨게 한다 (설명 문구 없음).
// 미리보기 이미지는 같은 폴더의 opengraph-image.jpg / twitter-image.jpg 가 자동으로 쓰인다.
const SITE_TITLE = "Ha.0's Portfolio";

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-theta-nine-rflyde6apv.vercel.app"),
  title: SITE_TITLE,
  openGraph: { title: SITE_TITLE, type: "website" },
  twitter: { card: "summary_large_image", title: SITE_TITLE },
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
