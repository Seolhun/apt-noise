'use client';

import { Download, Pause, Play, Trash2, Video } from 'lucide-react';
import { useRef, useState, useCallback } from 'react';

import type { Recording } from '~/features/soeum-monitor/hooks/use-recorder';

import { Button } from '~/shared/ui/button';

interface SoeumRecordingsListProps {
  recordings: Recording[];
  onDelete: (id: string) => void;
  onDownload: (recording: Recording) => void;
}

function formatTime(date: Date): string {
  return date.toLocaleString('ko-KR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

export function SoeumRecordingsList({ recordings, onDelete, onDownload }: SoeumRecordingsListProps) {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const mediaRef = useRef<HTMLMediaElement | null>(null);

  const stopPlayback = useCallback(() => {
    if (mediaRef.current) {
      mediaRef.current.pause();
      mediaRef.current.src = '';
      mediaRef.current.remove();
      mediaRef.current = null;
    }
    setPlayingId(null);
  }, []);

  const handlePlay = useCallback(
    (recording: Recording) => {
      if (playingId === recording.id) {
        stopPlayback();
      } else {
        stopPlayback();
        // Use <video> for video recordings, <audio> for audio-only
        const el = recording.hasVideo ? document.createElement('video') : document.createElement('audio');
        el.src = recording.url;
        if (el instanceof HTMLVideoElement) {
          el.playsInline = true;
        }
        el.play().catch(() => {});
        el.onended = () => {
          el.remove();
          mediaRef.current = null;
          setPlayingId(null);
        };
        mediaRef.current = el;
        setPlayingId(recording.id);
      }
    },
    [playingId, stopPlayback],
  );

  const handleDelete = useCallback(
    (id: string) => {
      // Stop playback if deleting the playing file
      if (playingId === id) {
        stopPlayback();
      }
      onDelete(id);
    },
    [playingId, stopPlayback, onDelete],
  );

  const handleDownloadAll = useCallback(() => {
    recordings.forEach((r) => onDownload(r));
  }, [recordings, onDownload]);

  if (recordings.length === 0) {
    return (
      <div className="rounded-2xl bg-card p-4 border border-border">
        <h3 className="text-sm font-medium text-muted-foreground mb-3">녹음 파일</h3>
        <div className="text-center text-muted-foreground py-8 space-y-1">
          <p>녹음된 파일이 없습니다</p>
          <p className="text-xs">소음 감지 시 자동으로 녹음됩니다</p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-card p-4 border border-border">
      <div className="flex items-center justify-between mb-1">
        <h3 className="text-sm font-medium text-muted-foreground">녹음 파일 ({recordings.length})</h3>
        <Button variant="ghost" size="sm" onClick={handleDownloadAll} className="text-xs">
          전체 다운로드
        </Button>
      </div>
      <p className="text-xs text-muted-foreground/60 mb-3">
        브라우저 메모리에만 저장됩니다. 페이지를 닫으면 사라지니 반드시 다운로드하세요.
      </p>
      <div className="space-y-2 max-h-64 overflow-y-auto">
        {recordings.map((recording) => (
          <div key={recording.id} className="flex items-center justify-between p-3 rounded-xl bg-muted/50 gap-2">
            <div className="min-w-0 flex-1">
              <div className="text-sm font-medium truncate flex items-center gap-1">
                {recording.hasVideo && <Video className="h-3 w-3 text-primary shrink-0" />}
                {formatTime(recording.startTime)}
              </div>
              <div className="text-xs text-muted-foreground">
                {recording.duration.toFixed(1)}초 | 최대 {recording.peakDb.toFixed(1)}dB | 평균{' '}
                {recording.avgDb.toFixed(1)}dB
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handlePlay(recording)}>
                {playingId === recording.id ? <Pause className="w-4 h-4 text-primary" /> : <Play className="w-4 h-4" />}
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => onDownload(recording)}>
                <Download className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-destructive hover:text-destructive"
                onClick={() => handleDelete(recording.id)}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
