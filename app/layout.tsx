import type { Metadata } from "next";
import localFont from "next/font/local";
import Header from "@/components/Header";
import "./globals.css";

// 마루부리체 (네이버, OFL 무료 폰트) — 우리 사이트에서 직접 제공
const maruBuri = localFont({
  src: [
    { path: "./fonts/MaruBuri-Light.woff2", weight: "300", style: "normal" },
    { path: "./fonts/MaruBuri-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-maruburi",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ha.0’s Portfolio",
  description: "UX/UI 포트폴리오",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={maruBuri.variable}>
      <body>
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
