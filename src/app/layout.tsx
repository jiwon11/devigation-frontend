import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'Devigation - 개발자를 위한 로드맵 플랫폼',
    template: '%s | Devigation',
  },
  description: '개발자들이 체계적으로 학습 경로를 설계하고, 커뮤니티와 함께 성장할 수 있는 플랫폼',
  keywords: ['roadmap', '개발자', '학습', '로드맵', '프로그래밍'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
