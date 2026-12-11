import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import { HairStoreProvider } from "@/context/hair-store";
import { AppShell } from "@/components/app-shell";
import "./globals.css";

const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-sans-kr",
  display: "swap",
});

export const metadata: Metadata = {
  title: "비포유컷 | 모질 데이터 기반 일상 헤어 플랫폼",
  description:
    "자르기 전에 내 모질로 먼저 확인하세요. 목동 주변 100% 핸드드라이 작업물, 별점 없는 팩트% 리포트, 89일 일상 헤어 라운지.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={notoSansKr.variable}>
      <body className="antialiased">
        <HairStoreProvider>
          <AppShell>{children}</AppShell>
        </HairStoreProvider>
      </body>
    </html>
  );
}
