import type { Metadata } from 'next';
import './globals.css';
import { Providers } from '@/components/Providers';

// Sanitize invalid env URLs before layout evaluation
for (const k of ['AUTH_URL', 'NEXTAUTH_URL']) {
  if (process.env[k]) {
    try {
      new URL(process.env[k]!);
    } catch {
      delete process.env[k];
    }
  }
}

export const metadata: Metadata = {
  title: '버디클럽 (Birdie Club) — 대한민국 프리미엄 골프 커뮤니티',
  description: '동반자 라운딩 조인, 장비 시타 리뷰, 골프 팁까지 가장 감각적이고 편리하게 즐기는 골프 밴드 커뮤니티',
};

export const dynamic = 'force-dynamic';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className="h-full">
      <body className="min-h-full flex flex-col bg-white text-[#1d1d1f] antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
