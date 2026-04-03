import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Newsreader } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const pretendard = localFont({
  src: [
    {
      path: "../fonts/PretendardVariable.woff2",
      style: "normal",
    },
  ],
  variable: "--font-pretendard",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PUMPKIN — 크리에이터의 굿즈, 씨앗에서 수확까지",
  description:
    "쇼핑몰 구축 · 결제 · 정산 · 제조 · 배송, 전부 우리가. 크리에이터 마진 50%, 48시간 쇼핑몰 오픈, 재고 부담 제로.",
  openGraph: {
    title: "PUMPKIN — 크리에이터의 굿즈, 씨앗에서 수확까지",
    description:
      "크리에이터 마진 50%, 48시간 쇼핑몰 오픈, 재고 부담 제로. 굿즈 올인원 플랫폼.",
    type: "website",
    locale: "ko_KR",
    images: ["/images/og-pumpkin.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "PUMPKIN — 크리에이터 굿즈 올인원 플랫폼",
    description: "크리에이터 마진 50%, 48시간 쇼핑몰 오픈, 재고 부담 제로.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${plusJakarta.variable} ${newsreader.variable} ${pretendard.variable}`}
    >
      <body className="min-h-dvh bg-background text-foreground">{children}</body>
    </html>
  );
}
