import type { Metadata } from 'next';

import { SoeumAboutView } from '~/views';

export const metadata: Metadata = {
  title: '서비스 소개 - 층간소음 모니터링',
  description:
    '층간소음, 참기만 하면 달라지는 게 없어요. 소리를 자동으로 기록하고 보조자료로 활용할 수 있는 무료 도구예요. 브라우저에서 바로, 개인정보 수집 없이.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return <SoeumAboutView />;
}
