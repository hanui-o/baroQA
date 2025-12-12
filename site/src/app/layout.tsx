import type { Metadata } from "next";
import { Krona_One } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const kronaOne = Krona_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-krona",
  display: "swap",
});

export const metadata: Metadata = {
  title: "바로QA - 웹사이트 QA 피드백 플랫폼",
  description:
    "1줄의 코드로 웹사이트 QA 피드백을 수집하고 GitHub Issue로 자동 연동하세요. SI 업체, 웹 에이전시, 프리랜서를 위한 QA 관리 도구입니다.",
  keywords: [
    "QA",
    "피드백",
    "웹사이트",
    "버그리포트",
    "SI",
    "웹에이전시",
    "GitHub",
  ],
  authors: [{ name: "바로QA" }],
  openGraph: {
    title: "바로QA - 웹사이트 QA 피드백 플랫폼",
    description:
      "1줄의 코드로 웹사이트 QA 피드백을 수집하고 GitHub Issue로 자동 연동하세요.",
    url: "https://baroqa.com",
    siteName: "바로QA",
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "바로QA - 웹사이트 QA 피드백 플랫폼",
    description:
      "1줄의 코드로 웹사이트 QA 피드백을 수집하고 GitHub Issue로 자동 연동하세요.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-gov.min.css"
        />
      </head>
      <body
        className={`${kronaOne.variable} font-sans antialiased`}
        style={{
          fontFamily:
            '"Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, Roboto, "Helvetica Neue", "Segoe UI", "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", sans-serif',
        }}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
