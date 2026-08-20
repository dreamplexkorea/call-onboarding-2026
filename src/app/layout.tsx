import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '드림플렉스 전화 온보딩 | Dreamplex Phone Guide',
  description: '학교 전화 응대를 위한 신입 직원 온보딩 — 실제 통화 기록에서 뽑은 질문 유형과 모범 답변',
  icons: {
    icon: '/assets/dreamplex-logo.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className="scroll-smooth">
      <body className="min-h-screen bg-white text-zinc-900 antialiased selection:bg-zinc-900 selection:text-white">
        {children}
      </body>
    </html>
  );
}
