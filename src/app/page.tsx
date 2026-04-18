import type { Metadata } from 'next';

import { SoeumMonitorView } from '~/views';

export const metadata: Metadata = {
  title: '소음측정 - 실시간 층간소음 감지 자동 녹음기',
  description: '실시간 데시벨 측정, 층간소음 자동 감지 녹음, 영상 녹화. 법적 기준 자동 비교. 설치 없이 무료.',
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return <SoeumMonitorView />;
}
