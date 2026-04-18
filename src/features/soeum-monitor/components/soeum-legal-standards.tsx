'use client';

import { useMemo, useState, useEffect } from 'react';

import { cn } from '~/shared/lib';

interface SoeumLegalStandardsProps {
  currentDb: number;
  leq1min: number;
  isMonitoring: boolean;
}

function checkNightTime(): boolean {
  const hour = new Date().getHours();
  return hour >= 22 || hour < 6;
}

export function SoeumLegalStandards({ currentDb, leq1min, isMonitoring }: SoeumLegalStandardsProps) {
  const [isNightTime, setIsNightTime] = useState(checkNightTime);

  // Re-check every minute
  useEffect(() => {
    if (!isMonitoring) return;
    const interval = setInterval(() => {
      setIsNightTime(checkNightTime());
    }, 60_000);
    return () => clearInterval(interval);
  }, [isMonitoring]);

  const standards = useMemo(
    () => ({
      directLeq: isNightTime ? 34 : 39,
      directLmax: isNightTime ? 52 : 57,
      airLeq: isNightTime ? 40 : 45,
    }),
    [isNightTime],
  );

  const exceedsDirectLeq = leq1min > standards.directLeq;
  const exceedsDirectLmax = currentDb > standards.directLmax;

  if (!isMonitoring) return null;

  return (
    <div className="rounded-2xl bg-card p-4 border border-border">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-muted-foreground">
          층간소음 기준 ({isNightTime ? '야간 22~06시' : '주간 06~22시'})
        </h3>
        {(exceedsDirectLeq || exceedsDirectLmax) && (
          <span className="text-xs text-destructive font-medium">기준 초과</span>
        )}
      </div>
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div
          className={cn(
            'rounded-lg p-2 border',
            exceedsDirectLeq ? 'border-destructive bg-destructive/10' : 'border-border',
          )}
        >
          <div className="text-muted-foreground">직접충격 1분 Leq</div>
          <div className="font-semibold">{standards.directLeq} dB(A)</div>
        </div>
        <div
          className={cn(
            'rounded-lg p-2 border',
            exceedsDirectLmax ? 'border-destructive bg-destructive/10' : 'border-border',
          )}
        >
          <div className="text-muted-foreground">직접충격 Lmax</div>
          <div className="font-semibold">{standards.directLmax} dB(A)</div>
        </div>
      </div>
    </div>
  );
}
