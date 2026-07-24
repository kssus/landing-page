import Script from 'next/script';
import Navbar from '@/components/Navbar';
import './globals.css';

export const metadata = {
  title: '풍무 해링턴 플레이스',
  description: '서울 지하철 5호선 연장 예타 통과, 더블 역세권 대단지 프리미엄',
  icons: {
    icon: '/img/favicon-removebg-preview.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Mono:ital,wght@0,200..800;1,200..800&family=Noto+Serif+KR:wght@200..900&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Navbar />
        {children}
        <Script
          src="https://kit.fontawesome.com/be050517f7.js"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
