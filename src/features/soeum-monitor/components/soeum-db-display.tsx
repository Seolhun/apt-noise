'use client';

import { useMemo } from 'react';

import { cn } from '~/shared/lib';

interface SoeumDbDisplayProps {
  currentDb: number;
  peakDb: number;
  leq1min: number;
  threshold: number;
  isMonitoring: boolean;
}

function getDbLevel(db: number): { color: string; label: string; bgColor: string } {
  if (db <= 40) return { color: 'text-green-500', label: '매우 조용', bgColor: 'bg-green-500' };
  if (db <= 50) return { color: 'text-green-400', label: '조용함', bgColor: 'bg-green-400' };
  if (db <= 60) return { color: 'text-lime-400', label: '일반 대화', bgColor: 'bg-lime-400' };
  if (db <= 70) return { color: 'text-yellow-400', label: '사무실', bgColor: 'bg-yellow-400' };
  if (db <= 75) return { color: 'text-yellow-500', label: '시끄러운 대화', bgColor: 'bg-yellow-500' };
  if (db <= 85) return { color: 'text-orange-500', label: '소음', bgColor: 'bg-orange-500' };
  if (db <= 95) return { color: 'text-orange-600', label: '강한 소음', bgColor: 'bg-orange-600' };
  if (db <= 105) return { color: 'text-red-500', label: '매우 시끄러움', bgColor: 'bg-red-500' };
  return { color: 'text-red-600', label: '위험 수준', bgColor: 'bg-red-600' };
}

export function SoeumDbDisplay({ currentDb, peakDb, leq1min, threshold, isMonitoring }: SoeumDbDisplayProps) {
  const level = useMemo(() => getDbLevel(currentDb), [currentDb]);
  const progressPercent = useMemo(() => Math.min(100, (currentDb / 130) * 100), [currentDb]);
  const thresholdPercent = useMemo(() => (threshold / 130) * 100, [threshold]);

  return (
    <div className="rounded-2xl bg-card p-6 border border-border">
      <div className="flex flex-col items-center gap-4">
        {/* Current dB Value */}
        <div className="text-center">
          <div className={cn('text-7xl font-bold tabular-nums transition-colors', level.color)}>
            {isMonitoring ? currentDb.toFixed(1) : '--'}
          </div>
          <div className="text-2xl text-muted-foreground">dB(A)</div>
          <div className={cn('text-lg font-medium mt-1 transition-colors', level.color)}>
            {isMonitoring ? level.label : '대기 중'}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full relative">
          <div className="h-4 rounded-full bg-muted overflow-hidden">
            <div
              className={cn('h-full transition-all duration-100 rounded-full', level.bgColor)}
              style={{ width: `${isMonitoring ? progressPercent : 0}%` }}
            />
          </div>
          <div className="absolute top-0 h-4 w-0.5 bg-red-500" style={{ left: `${thresholdPercent}%` }} />
          <div
            className="absolute -top-5 text-xs text-red-500 -translate-x-1/2"
            style={{ left: `${thresholdPercent}%` }}
          >
            {threshold}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 w-full text-center mt-2">
          <div className="rounded-xl bg-muted/50 p-3">
            <div className="text-xs text-muted-foreground mb-1">피크</div>
            <div className="text-xl font-semibold tabular-nums">{isMonitoring ? peakDb.toFixed(1) : '--'}</div>
          </div>
          <div className="rounded-xl bg-muted/50 p-3">
            <div className="text-xs text-muted-foreground mb-1">1분 Leq</div>
            <div className="text-xl font-semibold tabular-nums">{isMonitoring ? leq1min.toFixed(1) : '--'}</div>
          </div>
          <div className="rounded-xl bg-muted/50 p-3">
            <div className="text-xs text-muted-foreground mb-1">임계값</div>
            <div className="text-xl font-semibold tabular-nums">{threshold}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
