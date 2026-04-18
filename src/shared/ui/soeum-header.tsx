'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { SoeumTourButton } from '~/features/soeum-monitor/components/soeum-tour';
import { cn } from '~/shared/lib';

const NAV_ITEMS = [
  { href: '/', label: '측정' },
  { href: '/guide', label: '가이드' },
  { href: '/info', label: '정보' },
  { href: '/about', label: '소개' },
];

export function SoeumHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="mx-auto w-full max-w-2xl px-4 py-3">
        <div className="flex items-center justify-between">
          <Link href="/">
            <div>
              <h1 className="text-lg font-bold">소음측정</h1>
              <p className="text-xs text-muted-foreground">층간소음 감지 자동 녹음기</p>
            </div>
          </Link>
          <nav className="flex items-center gap-4 text-sm">
            <SoeumTourButton />
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'transition-colors',
                  pathname === item.href
                    ? 'text-foreground font-medium'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
