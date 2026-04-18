'use client';

import { useEffect, useRef } from 'react';

interface SoeumWaveformGraphProps {
  getDbHistory: () => number[];
  threshold: number;
  isMonitoring: boolean;
}

export function SoeumWaveformGraph({ getDbHistory, threshold, isMonitoring }: SoeumWaveformGraphProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isMonitoring) {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const draw = () => {
      const history = getDbHistory();
      const width = canvas.width;
      const height = canvas.height;
      const padding = 20;

      ctx.fillStyle = '#111111';
      ctx.fillRect(0, 0, width, height);

      if (history.length < 2) {
        animationRef.current = requestAnimationFrame(draw);
        return;
      }

      // Threshold line
      const thresholdY = height - padding - (threshold / 130) * (height - padding * 2);
      ctx.strokeStyle = '#ef4444';
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(padding, thresholdY);
      ctx.lineTo(width - padding, thresholdY);
      ctx.stroke();
      ctx.setLineDash([]);

      const stepX = (width - padding * 2) / 119;

      // Gradient fill
      const gradient = ctx.createLinearGradient(0, height - padding, 0, padding);
      gradient.addColorStop(0, 'rgba(34, 197, 94, 0.3)');
      gradient.addColorStop(0.5, 'rgba(234, 179, 8, 0.3)');
      gradient.addColorStop(1, 'rgba(239, 68, 68, 0.3)');

      ctx.beginPath();
      ctx.moveTo(padding, height - padding);

      history.forEach((db, i) => {
        const x = padding + i * stepX;
        const y = height - padding - (db / 130) * (height - padding * 2);
        ctx.lineTo(x, y);
      });

      ctx.lineTo(padding + (history.length - 1) * stepX, height - padding);
      ctx.closePath();
      ctx.fillStyle = gradient;
      ctx.fill();

      // Line
      ctx.beginPath();
      history.forEach((db, i) => {
        const x = padding + i * stepX;
        const y = height - padding - (db / 130) * (height - padding * 2);
        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      });

      const lineGradient = ctx.createLinearGradient(0, height - padding, 0, padding);
      lineGradient.addColorStop(0, '#22c55e');
      lineGradient.addColorStop(0.5, '#eab308');
      lineGradient.addColorStop(1, '#ef4444');

      ctx.strokeStyle = lineGradient;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Y-axis labels
      ctx.fillStyle = '#666666';
      ctx.font = '10px sans-serif';
      ctx.textAlign = 'right';
      const yLabels = [0, 30, 60, 90, 120];
      yLabels.forEach((label) => {
        const y = height - padding - (label / 130) * (height - padding * 2);
        ctx.fillText(label.toString(), padding - 5, y + 3);
      });

      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isMonitoring, getDbHistory, threshold]);

  if (!isMonitoring) return null;

  return (
    <div className="rounded-2xl bg-card p-4 border border-border">
      <h3 className="text-sm font-medium text-muted-foreground mb-3">실시간 파형</h3>
      <canvas ref={canvasRef} width={400} height={150} className="w-full h-auto rounded-lg" />
    </div>
  );
}
