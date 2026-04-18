'use client';

import { useState, useRef, useCallback, useEffect } from 'react';

interface AudioAnalyzerState {
  isMonitoring: boolean;
  currentDb: number;
  peakDb: number;
  leq1min: number;
  lmaxCount: number;
  error: string | null;
}

interface AudioAnalyzerOptions {
  threshold: number;
  calibrationOffset: number;
  lmaxThreshold: number;
}

// A-Weighting filter (IEC 61672)
function aWeighting(f: number): number {
  const f2 = f * f;
  const num = Math.pow(12194, 2) * f2 * f2;
  const den =
    (f2 + Math.pow(20.6, 2)) *
    Math.sqrt((f2 + Math.pow(107.7, 2)) * (f2 + Math.pow(737.9, 2))) *
    (f2 + Math.pow(12194, 2));
  const ra = num / den;
  return 20 * Math.log10(ra) + 2.0;
}

export function useAudioAnalyzer(options: AudioAnalyzerOptions) {
  const [state, setState] = useState<AudioAnalyzerState>({
    isMonitoring: false,
    currentDb: 0,
    peakDb: 0,
    leq1min: 0,
    lmaxCount: 0,
    error: null,
  });

  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const leqSamplesRef = useRef<{ value: number; time: number }[]>([]);
  const lmaxEventsRef = useRef<{ dBA: number; time: number }[]>([]);
  const dbHistoryRef = useRef<number[]>([]);

  const calculateDBA = useCallback(
    (analyser: AnalyserNode, audioCtx: AudioContext, calibrationOffset: number): number => {
      const freqData = new Float32Array(analyser.frequencyBinCount);
      analyser.getFloatFrequencyData(freqData);

      const binHz = audioCtx.sampleRate / analyser.fftSize;
      let sumPower = 0;

      for (let i = 0; i < freqData.length; i++) {
        const freq = i * binHz;
        if (freq < 20 || freq > 20000) continue;
        const weightedDb = freqData[i] + aWeighting(freq);
        sumPower += Math.pow(10, weightedDb / 10);
      }

      const dBFS = 10 * Math.log10(Math.max(sumPower, 1e-10));
      // 94 dB SPL = 1 Pa reference point (base conversion from dBFS to dB SPL)
      return dBFS + 94 + calibrationOffset;
    },
    [],
  );

  const updateLeq = useCallback((dBA: number) => {
    const now = Date.now();
    leqSamplesRef.current.push({ value: dBA, time: now });
    const cutoff = now - 60000;
    leqSamplesRef.current = leqSamplesRef.current.filter((s) => s.time > cutoff);

    if (leqSamplesRef.current.length === 0) return 0;

    const avgPower =
      leqSamplesRef.current.reduce((sum, s) => sum + Math.pow(10, s.value / 10), 0) / leqSamplesRef.current.length;

    return 10 * Math.log10(avgPower);
  }, []);

  // Lmax: count per-event (one continuous exceed = 1 event, min 3s gap between events)
  const lmaxAboveRef = useRef(false);
  const lmaxLastEventRef = useRef(0);

  const updateLmax = useCallback((dBA: number, threshold: number) => {
    const now = Date.now();
    if (dBA > threshold) {
      // Only count as new event if was below threshold before (and 3s gap)
      if (!lmaxAboveRef.current && now - lmaxLastEventRef.current > 3000) {
        lmaxEventsRef.current.push({ dBA, time: now });
        lmaxLastEventRef.current = now;
      }
      lmaxAboveRef.current = true;
    } else {
      lmaxAboveRef.current = false;
    }
    // Keep only last 1 hour
    const cutoff = now - 3600000;
    lmaxEventsRef.current = lmaxEventsRef.current.filter((e) => e.time > cutoff);
    return lmaxEventsRef.current.length;
  }, []);

  const analyze = useCallback(() => {
    if (!analyserRef.current || !audioContextRef.current) return;

    const dBA = calculateDBA(analyserRef.current, audioContextRef.current, options.calibrationOffset);
    const clampedDb = Math.max(0, Math.min(130, dBA));

    dbHistoryRef.current.push(clampedDb);
    if (dbHistoryRef.current.length > 120) {
      dbHistoryRef.current.shift();
    }

    const leq = updateLeq(clampedDb);
    const lmaxCount = updateLmax(clampedDb, options.lmaxThreshold);

    setState((prev) => ({
      ...prev,
      currentDb: clampedDb,
      peakDb: Math.max(prev.peakDb, clampedDb),
      leq1min: leq,
      lmaxCount,
    }));

    animationFrameRef.current = requestAnimationFrame(analyze);
  }, [calculateDBA, updateLeq, updateLmax, options.calibrationOffset, options.lmaxThreshold]);

  const startMonitoring = useCallback(
    async (externalStream: MediaStream) => {
      try {
        audioContextRef.current = new AudioContext();
        await audioContextRef.current.resume();

        analyserRef.current = audioContextRef.current.createAnalyser();
        analyserRef.current.fftSize = 2048;
        analyserRef.current.smoothingTimeConstant = 0.8;

        const source = audioContextRef.current.createMediaStreamSource(externalStream);
        source.connect(analyserRef.current);

        setState((prev) => ({ ...prev, isMonitoring: true, error: null, peakDb: 0 }));
        leqSamplesRef.current = [];
        lmaxEventsRef.current = [];
        dbHistoryRef.current = [];

        analyze();

        if ('wakeLock' in navigator) {
          try {
            await (
              navigator as Navigator & { wakeLock: { request: (type: string) => Promise<unknown> } }
            ).wakeLock.request('screen');
          } catch {
            // Wake lock not supported or denied
          }
        }
      } catch {
        setState((prev) => ({
          ...prev,
          error: '오디오 분석을 시작할 수 없습니다.',
        }));
      }
    },
    [analyze],
  );

  const stopMonitoring = useCallback(() => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
    }

    setState((prev) => ({ ...prev, isMonitoring: false }));
  }, []);

  const getDbHistory = useCallback(() => {
    return [...dbHistoryRef.current];
  }, []);

  useEffect(() => {
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  return {
    ...state,
    startMonitoring,
    stopMonitoring,
    getDbHistory,
  };
}
