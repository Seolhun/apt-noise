'use client';

import * as React from 'react';

import { cn } from '~/shared/lib';

interface SliderProps {
  value: number[];
  onValueChange: (value: number[]) => void;
  min?: number;
  max?: number;
  step?: number;
  className?: string;
}

export function Slider({ value, onValueChange, min = 0, max = 100, step = 1, className }: SliderProps) {
  const percent = ((value[0] - min) / (max - min)) * 100;

  const handleChange = React.useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onValueChange([Number(e.target.value)]);
    },
    [onValueChange],
  );

  return (
    <div className={cn('relative flex w-full min-w-0 items-center', className)}>
      <div className="relative h-2 w-full min-w-0 rounded-full bg-secondary overflow-hidden">
        <div className="absolute h-full rounded-full bg-primary" style={{ width: `${percent}%` }} />
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value[0]}
        onChange={handleChange}
        className="absolute w-full cursor-pointer opacity-0"
        style={{ height: '24px' }}
      />
    </div>
  );
}
