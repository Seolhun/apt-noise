import type { Metadata } from 'next';

import { SoeumGuideView } from '~/views';

export const metadata: Metadata = {
  title: '사용 가이드 - 소음측정 앱 사용 방법',
  description: '소음측정 앱 사용법, 설정 방법, 자주 묻는 질문. 외장 마이크 추천, 백그라운드 작동, 파일 저장 안내.',
  alternates: { canonical: '/guide' },
};

export default function GuidePage() {
  return <SoeumGuideView />;
}
