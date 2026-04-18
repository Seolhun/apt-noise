import type { Metadata, Viewport } from 'next';

import { SoeumAdSenseProvider, SoeumGA4Provider, SoeumGtagInitScript } from '../shared/providers';

import '../assets/globals.css';

export const metadata: Metadata = {
  title: {
    default: '소음측정 - 층간소음 감지 자동 녹음기 | apt-noise.com',
    template: '%s | 소음측정 apt-noise.com',
  },
  description:
    '층간소음 자동 감지 녹음으로 보조자료를 확보하세요. 실시간 데시벨 측정, 영상 녹화, 법적 기준 자동 비교. 설치 없이 무료.',
  keywords: [
    '층간소음',
    '소음측정',
    '소음 녹음',
    '데시벨 측정',
    '아파트 소음',
    '층간소음 기준',
    '소음 앱',
    '소음 보조자료',
  ],
  metadataBase: new URL('https://apt-noise.com'),
  alternates: { canonical: '/' },
  manifest: '/manifest.json',
  robots: { index: true, follow: true },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: '소음측정',
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: '소음측정 - 층간소음 감지 자동 녹음기',
    description: '층간소음 자동 감지 녹음으로 보조자료를 확보하세요. 설치 없이 무료.',
    type: 'website',
    locale: 'ko_KR',
    url: 'https://apt-noise.com',
    siteName: '소음측정 apt-noise.com',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#050505',
  viewportFit: 'cover',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <head>
        <SoeumGtagInitScript />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebApplication',
              name: '소음측정',
              url: 'https://apt-noise.com',
              description:
                '층간소음 자동 감지 녹음으로 보조자료를 확보하세요. 실시간 데시벨 측정, 영상 녹화, 법적 기준 자동 비교.',
              applicationCategory: 'UtilitiesApplication',
              operatingSystem: 'Any',
              offers: { '@type': 'Offer', price: '0', priceCurrency: 'KRW' },
              inLanguage: 'ko',
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased">
        {children}
        <SoeumGA4Provider />
        <SoeumAdSenseProvider />
        <script
          dangerouslySetInnerHTML={{
            __html: `if('serviceWorker' in navigator){navigator.serviceWorker.register('/sw.js').catch(function(){});}`,
          }}
        />
      </body>
    </html>
  );
}
