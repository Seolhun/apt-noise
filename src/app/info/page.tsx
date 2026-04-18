import type { Metadata } from 'next';

import { SoeumInfoView } from '~/views';

export const metadata: Metadata = {
  title: '층간소음 법적 기준 - 주간/야간 소음 기준표',
  description:
    '공동주택 층간소음 법적 기준(국토교통부령). 직접충격소음 Leq/Lmax, 공기전달소음 기준. 이웃사이센터, 환경분쟁조정위원회 안내.',
  alternates: { canonical: '/info' },
};

export default function InfoPage() {
  return <SoeumInfoView />;
}
