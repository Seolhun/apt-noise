'use client';

import { driver } from 'driver.js';
import { useEffect } from 'react';

import 'driver.js/dist/driver.css';

const TOUR_SEEN_KEY = 'soeum-tour-seen';

function startTour() {
  const supportsDirectoryPicker = 'showDirectoryPicker' in window;

  const steps: { element?: string; popover: { title: string; description: string } }[] = [
    {
      popover: {
        title: '소음측정 앱입니다',
        description: '윗집 소음이 심할 때, 자동으로 녹음해서 보조자료를 남겨주는 앱이에요. 사용법을 알려드릴게요.',
      },
    },
    {
      element: '[data-tour="monitor-btn"]',
      popover: {
        title: '여기를 누르면 시작돼요',
        description: '초록색 버튼을 누르면 소음 측정이 시작됩니다. 소리가 크면 자동으로 녹음이 시작돼요.',
      },
    },
    {
      element: '[data-tour="db-display"]',
      popover: {
        title: '지금 얼마나 시끄러운지 보여줘요',
        description: '숫자가 클수록 시끄러운 거예요. 색깔이 빨갈수록 소음이 심한 거예요.',
      },
    },
    {
      element: '[data-tour="settings"]',
      popover: {
        title: '설정을 바꿀 수 있어요',
        description:
          '얼마나 시끄러울 때 녹음할지, 영상으로 찍을지 등을 정할 수 있어요. 한 번 설정하면 자동으로 저장돼요.',
      },
    },
    {
      element: '[data-tour="legal-notice"]',
      popover: {
        title: '법적 기준이 자동으로 바뀌어요',
        description:
          '낮(06~22시)과 밤(22~06시)의 소음 기준이 달라요. 시간에 맞춰 자동으로 바뀌니까 신경 쓸 필요 없어요.',
      },
    },
  ];

  // 저장 폴더 설정 스텝 (데스크톱 Chrome/Edge에서만)
  if (supportsDirectoryPicker) {
    steps.push({
      element: '[data-tour="save-folder"]',
      popover: {
        title: '저장 폴더를 먼저 정해주세요',
        description:
          '녹음/영상 파일이 저장될 폴더를 선택하세요. "폴더 선택" 버튼을 눌러 새 폴더를 만들어 지정하면 됩니다. 바탕화면은 선택 불가하니 하위 폴더를 만들어주세요.',
      },
    });
  }

  steps.push(
    {
      element: '[data-tour="recordings"]',
      popover: {
        title: '녹음된 파일이 여기에 쌓여요',
        description: '소음이 감지되면 자동으로 녹음돼요. 여기서 들어보거나 다운로드할 수 있어요.',
      },
    },
    {
      popover: {
        title: '스마트폰으로 쓰면 더 좋아요',
        description:
          '핸드폰을 거치대에 세워놓으면 영상도 같이 찍혀요. 아파트 호수가 보이고 시계가 나오면 보조자료로 더 좋아요.',
      },
    },
  );

  const d = driver({
    showProgress: true,
    animate: true,
    overlayColor: '#050505',
    overlayOpacity: 0.8,
    popoverClass: 'soeum-tour-popover',
    nextBtnText: '다음',
    prevBtnText: '이전',
    doneBtnText: '시작하기',
    steps,
    onDestroyed: () => {
      localStorage.setItem(TOUR_SEEN_KEY, 'true');
    },
  });

  d.drive();
}

export function SoeumTourButton() {
  return (
    <button
      onClick={startTour}
      className="text-muted-foreground hover:text-foreground transition-colors"
      aria-label="사용법 안내"
    >
      사용법
    </button>
  );
}

export function SoeumAutoTour() {
  useEffect(() => {
    const seen = localStorage.getItem(TOUR_SEEN_KEY);
    if (!seen) {
      const timer = setTimeout(() => startTour(), 800);
      return () => clearTimeout(timer);
    }
  }, []);

  return null;
}
