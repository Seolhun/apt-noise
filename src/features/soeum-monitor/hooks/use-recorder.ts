'use client';

import { useRef, useCallback, useEffect } from 'react';

import { useSoeumMonitor } from '~/shared/stores';
import { useSoeumSettings } from '~/shared/stores';

export interface Recording {
  id: string;
  blob: Blob;
  url: string;
  startTime: Date;
  duration: number;
  peakDb: number;
  avgDb: number;
  hasVideo: boolean;
}

function getSupportedMimeType(hasVideo: boolean): string {
  // mp4 first for iOS Safari compatibility
  const videoCandidates = ['video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'];
  const audioCandidates = ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm', 'audio/ogg'];
  const candidates = hasVideo ? videoCandidates : audioCandidates;
  for (const mime of candidates) {
    if (MediaRecorder.isTypeSupported(mime)) return mime;
  }
  return '';
}

function getFileExtension(mimeType: string): string {
  if (mimeType.includes('mp4')) return '.mp4';
  if (mimeType.includes('webm')) return '.webm';
  if (mimeType.includes('ogg')) return '.ogg';
  return '.webm';
}

function downloadFile(blob: Blob, filename: string) {
  // iOS Safari doesn't support <a download> with blob URLs
  // Use navigator.share as primary method on mobile, fallback to <a>
  if (navigator.share && navigator.canShare?.({ files: [new File([blob], filename)] })) {
    const file = new File([blob], filename, { type: blob.type });
    navigator.share({ files: [file] }).catch(() => {});
    return;
  }

  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function useRecorder(stream: MediaStream | null) {
  const { autoDownload, saveDirHandle, threshold, holdTime } = useSoeumSettings();
  const { addRecording, setStatus } = useSoeumMonitor();

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const startTimeRef = useRef<Date | null>(null);
  const durationRef = useRef<number>(0);
  const durationIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const holdTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const holdIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const dbSamplesRef = useRef<number[]>([]);
  const peakDbRef = useRef<number>(0);
  const isRecordingRef = useRef(false);
  const recordingDurationRef = useRef(0);

  // Use refs to read latest store values in callbacks without re-creating them
  const autoDownloadRef = useRef(autoDownload);
  autoDownloadRef.current = autoDownload;
  const saveDirHandleRef = useRef(saveDirHandle);
  saveDirHandleRef.current = saveDirHandle;
  const thresholdRef = useRef(threshold);
  thresholdRef.current = threshold;
  const holdTimeRef = useRef(holdTime);
  holdTimeRef.current = holdTime;

  const saveRecording = useCallback(
    async (blob: Blob, startTime: Date, duration: number, peakDb: number, avgDb: number, hasVideo: boolean) => {
      const pad = (n: number) => String(n).padStart(2, '0');
      const d = startTime;
      const prefix = hasVideo ? 'noise_video' : 'noise';
      const ext = getFileExtension(blob.type);
      const filename = `${prefix}_${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}_${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}${ext}`;

      const url = URL.createObjectURL(blob);
      const recording: Recording = {
        id: crypto.randomUUID(),
        blob,
        url,
        startTime,
        duration,
        peakDb,
        avgDb,
        hasVideo,
      };

      addRecording(recording);

      const dirHandle = saveDirHandleRef.current;
      if (dirHandle) {
        try {
          const fileHandle = await dirHandle.getFileHandle(filename, { create: true });
          const writable = await fileHandle.createWritable();
          await writable.write(blob);
          await writable.close();
        } catch {
          downloadFile(blob, filename);
        }
      } else if (autoDownloadRef.current) {
        downloadFile(blob, filename);
      }

      setStatus(hasVideo ? '영상 저장됨' : '녹음 저장됨');
    },
    [addRecording, setStatus],
  );

  const startRecording = useCallback(() => {
    if (!stream || isRecordingRef.current) return;

    const hasVideo = stream.getVideoTracks().length > 0;
    const mimeType = getSupportedMimeType(hasVideo);
    if (!mimeType) {
      setStatus('이 브라우저에서는 녹음이 지원되지 않습니다');
      return;
    }

    chunksRef.current = [];
    dbSamplesRef.current = [];
    peakDbRef.current = 0;
    startTimeRef.current = new Date();

    const recorder = new MediaRecorder(stream, { mimeType });

    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) {
        chunksRef.current.push(e.data);
      }
    };

    recorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: mimeType });
      const duration = durationRef.current;
      const avgDb =
        dbSamplesRef.current.length > 0
          ? dbSamplesRef.current.reduce((a, b) => a + b, 0) / dbSamplesRef.current.length
          : 0;

      if (startTimeRef.current && duration > 0) {
        saveRecording(blob, startTimeRef.current, duration, peakDbRef.current, avgDb, hasVideo);
      }
    };

    recorder.start(1000);
    mediaRecorderRef.current = recorder;
    isRecordingRef.current = true;
    durationRef.current = 0;
    recordingDurationRef.current = 0;
    setStatus(hasVideo ? '영상 녹화 중...' : '녹음 중...');

    durationIntervalRef.current = setInterval(() => {
      durationRef.current += 0.1;
      recordingDurationRef.current = durationRef.current;
    }, 100);
  }, [stream, saveRecording, setStatus]);

  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }

    if (durationIntervalRef.current) {
      clearInterval(durationIntervalRef.current);
    }
    if (holdTimeoutRef.current) {
      clearTimeout(holdTimeoutRef.current);
    }
    if (holdIntervalRef.current) {
      clearInterval(holdIntervalRef.current);
    }

    isRecordingRef.current = false;
    mediaRecorderRef.current = null;
  }, []);

  const handleAutoRecording = useCallback(
    (currentDb: number, isMonitoring: boolean, autoRecord: boolean) => {
      if (!isMonitoring || !autoRecord) return;

      // Track dB samples during recording
      if (isRecordingRef.current) {
        dbSamplesRef.current.push(currentDb);
        peakDbRef.current = Math.max(peakDbRef.current, currentDb);
      }

      const currentThreshold = thresholdRef.current;
      const currentHoldTime = holdTimeRef.current;

      if (currentDb >= currentThreshold) {
        if (holdTimeoutRef.current) {
          clearTimeout(holdTimeoutRef.current);
          holdTimeoutRef.current = null;
        }
        if (holdIntervalRef.current) {
          clearInterval(holdIntervalRef.current);
          holdIntervalRef.current = null;
        }

        if (!isRecordingRef.current) {
          startRecording();
        }
      } else if (isRecordingRef.current && !holdTimeoutRef.current) {
        setStatus(`종료 대기 중... (${currentHoldTime}초 후 저장)`);

        let countdown = currentHoldTime;
        holdIntervalRef.current = setInterval(() => {
          countdown -= 0.1;
          setStatus(`종료 대기 중... (${countdown.toFixed(1)}초 후 저장)`);
        }, 100);

        holdTimeoutRef.current = setTimeout(() => {
          stopRecording();
          if (holdIntervalRef.current) {
            clearInterval(holdIntervalRef.current);
          }
          holdTimeoutRef.current = null;
          holdIntervalRef.current = null;
        }, currentHoldTime * 1000);
      }
    },
    [startRecording, stopRecording, setStatus],
  );

  const downloadRecording = useCallback((recording: Recording) => {
    const pad = (n: number) => String(n).padStart(2, '0');
    const d = recording.startTime;
    const prefix = recording.hasVideo ? 'noise_video' : 'noise';
    const ext = getFileExtension(recording.blob.type);
    const filename = `${prefix}_${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}_${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}${ext}`;
    downloadFile(recording.blob, filename);
  }, []);

  useEffect(() => {
    return () => {
      if (durationIntervalRef.current) clearInterval(durationIntervalRef.current);
      if (holdTimeoutRef.current) clearTimeout(holdTimeoutRef.current);
      if (holdIntervalRef.current) clearInterval(holdIntervalRef.current);
    };
  }, []);

  return {
    isRecordingRef,
    recordingDurationRef,
    startRecording,
    stopRecording,
    handleAutoRecording,
    downloadRecording,
  };
}
