'use client';

import { AlertCircle, Circle, Mic, MicOff, ShieldCheck, Video } from 'lucide-react';
import { useEffect, useRef, useCallback, useState } from 'react';

import {
  SoeumAutoTour,
  SoeumDbDisplay,
  SoeumLegalStandards,
  SoeumRecordingsList,
  SoeumSettingsPanel,
  SoeumWaveformGraph,
  useAudioAnalyzer,
  useRecorder,
} from '~/features/soeum-monitor';
import { cn } from '~/shared/lib';
import { useSoeumMonitor, useSoeumSettings } from '~/shared/stores';
import { Button } from '~/shared/ui/button';
import { SoeumHeader } from '~/shared/ui/soeum-header';

export function SoeumMonitorView() {
  const { threshold, calibrationOffset, autoRecord, videoMode, setVideoMode } = useSoeumSettings();
  const { status, permissionDenied, recordings, setStatus, setPermissionDenied, deleteRecording } = useSoeumMonitor();

  const [showPrivacyNotice, setShowPrivacyNotice] = useState(false);
  const [hasCamera, setHasCamera] = useState(true);

  const streamRef = useRef<MediaStream | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const { isMonitoring, currentDb, peakDb, leq1min, lmaxCount, error, startMonitoring, stopMonitoring, getDbHistory } =
    useAudioAnalyzer({
      threshold,
      calibrationOffset,
      lmaxThreshold: 57,
    });

  const { isRecordingRef, startRecording, stopRecording, handleAutoRecording, downloadRecording } = useRecorder(
    streamRef.current,
  );

  // Connect stream to video preview when monitoring starts
  useEffect(() => {
    if (isMonitoring && videoMode && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
      videoRef.current.play().catch(() => {});
    }
    if (!isMonitoring && videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, [isMonitoring, videoMode]);

  const handleStartMonitoring = useCallback(async () => {
    setPermissionDenied(false);

    // Show privacy notice on first video recording
    if (videoMode && !showPrivacyNotice) {
      setShowPrivacyNotice(true);
    }

    // Pre-check permissions
    try {
      const micStatus = await navigator.permissions.query({ name: 'microphone' as PermissionName });
      if (micStatus.state === 'denied') {
        setPermissionDenied(true);
        setStatus('마이크 권한이 차단되어 있습니다.');
        return;
      }
    } catch {
      // Safari doesn't support permissions.query
    }

    // Try video+audio first, fallback to audio-only
    let stream: MediaStream;
    try {
      if (videoMode) {
        stream = await navigator.mediaDevices.getUserMedia({
          audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
          video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } },
        });
      } else {
        stream = await navigator.mediaDevices.getUserMedia({
          audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
        });
      }
    } catch {
      // Video failed — fallback to audio only
      if (videoMode) {
        try {
          stream = await navigator.mediaDevices.getUserMedia({
            audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
          });
          setVideoMode(false);
          setHasCamera(false);
          setStatus('카메라를 사용할 수 없어 녹음 모드로 전환합니다.');
        } catch {
          setPermissionDenied(true);
          setStatus('권한이 거부되었습니다.');
          return;
        }
      } else {
        setPermissionDenied(true);
        setStatus('권한이 거부되었습니다.');
        return;
      }
    }

    streamRef.current = stream;
    await startMonitoring(stream);

    const activeVideoMode = stream.getVideoTracks().length > 0;
    setStatus(activeVideoMode ? '영상 모니터링 중 - 소음 대기' : '모니터링 중 - 소음 대기');
  }, [startMonitoring, setStatus, setPermissionDenied, videoMode, setVideoMode, showPrivacyNotice]);

  const handleStopMonitoring = useCallback(() => {
    stopMonitoring();
    if (isRecordingRef.current) {
      stopRecording();
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setStatus('모니터링 중지됨');
  }, [stopMonitoring, isRecordingRef, stopRecording, setStatus]);

  useEffect(() => {
    if (isMonitoring && streamRef.current) {
      handleAutoRecording(currentDb, isMonitoring, autoRecord);
    }
  }, [currentDb, isMonitoring, autoRecord, handleAutoRecording]);

  function getStatusStyle() {
    if (error) return 'bg-destructive/20 text-destructive';
    if (isRecordingRef.current) return 'bg-red-500/20 text-red-400';
    if (isMonitoring) return 'bg-primary/20 text-primary';
    return 'bg-muted text-muted-foreground';
  }

  return (
    <div className="min-h-dvh bg-background">
      <SoeumHeader />

      {/* Main Content */}
      <main className="mx-auto w-full max-w-lg px-4 py-4 space-y-4">
        {/* Status Message */}
        <div className={cn('text-center py-2 px-4 rounded-xl text-sm', getStatusStyle())}>
          {isRecordingRef.current && (
            <span className="inline-flex items-center gap-2">
              <Circle className="w-2 h-2 fill-red-500 text-red-500 animate-pulse-recording" />
              {status}
            </span>
          )}
          {!isRecordingRef.current && (error || status)}
        </div>

        {/* No Camera Fallback Notice */}
        {!hasCamera && (
          <div className="rounded-xl bg-muted p-3 text-xs text-muted-foreground text-center">
            이 기기에 카메라가 없어 녹음 모드로 전환되었습니다
          </div>
        )}

        {/* Permission Denied Guide */}
        {permissionDenied && (
          <div className="rounded-2xl bg-destructive/10 border border-destructive/30 p-4 space-y-3">
            <div className="flex items-start gap-2">
              <AlertCircle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
              <div className="space-y-2 text-sm">
                <p className="font-medium text-destructive">권한 해제 방법</p>
                <div className="text-muted-foreground space-y-1.5">
                  <p>
                    <strong>iPhone Safari:</strong> 설정 → Safari → 마이크 → 허용
                  </p>
                  <p>
                    <strong>Android Chrome:</strong> 주소창 왼쪽 자물쇠 → 사이트 설정 → 마이크/카메라 → 허용
                  </p>
                  <p>
                    <strong>PC Chrome:</strong> 주소창 왼쪽 자물쇠 → 마이크/카메라 → 허용 → 새로고침
                  </p>
                  <p>
                    <strong>Safari (Mac):</strong> Safari → 설정 → 웹사이트 → 마이크 → 허용
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-xs text-destructive"
                  onClick={() => {
                    setPermissionDenied(false);
                    handleStartMonitoring();
                  }}
                >
                  권한 설정 후 다시 시도
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Privacy Notice for Video Mode */}
        {showPrivacyNotice && videoMode && !isMonitoring && (
          <div className="rounded-2xl bg-card border border-border p-4 space-y-3">
            <div className="flex items-start gap-2">
              <ShieldCheck className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <div className="space-y-2 text-sm">
                <p className="font-medium">영상 녹화 안내</p>
                <div className="text-muted-foreground space-y-1.5">
                  <p>
                    영상은 <strong>서버에 전송되지 않으며</strong>, 기기에만 저장됩니다.
                  </p>
                  <p>
                    타인의 사생활이 침해되지 않도록 <strong>본인 거주 공간만</strong> 촬영하세요.
                  </p>
                </div>
                <div className="pt-1 border-t border-border mt-2">
                  <p className="text-xs text-muted-foreground font-medium mb-1">촬영 팁</p>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    <li>- 아파트 호수/동 번호가 보이는 위치에 거치</li>
                    <li>- 시계가 화면에 노출되면 시간 보조자료로 활용 가능</li>
                    <li>- 후면 카메라를 방 안쪽으로 향하게 세워두기</li>
                  </ul>
                </div>
                <Button variant="ghost" size="sm" className="text-xs" onClick={() => setShowPrivacyNotice(false)}>
                  확인
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Camera Preview — always rendered when videoMode, hidden when not monitoring */}
        {videoMode && (
          <div
            className={cn(
              'rounded-2xl bg-card border border-border overflow-hidden relative',
              !isMonitoring && 'hidden',
            )}
          >
            <video ref={videoRef} muted playsInline className="w-full aspect-video object-cover" />
            {isRecordingRef.current && (
              <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-red-500/80 text-white text-xs px-2 py-1 rounded-full">
                <Circle className="h-2 w-2 fill-white animate-pulse-recording" />
                REC
              </div>
            )}
            <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-black/60 text-white text-xs px-2 py-1 rounded-full">
              <Video className="h-3 w-3" />
              영상 녹화 모드
            </div>
          </div>
        )}

        <div data-tour="db-display">
          <SoeumDbDisplay
            currentDb={currentDb}
            peakDb={peakDb}
            leq1min={leq1min}
            threshold={threshold}
            isMonitoring={isMonitoring}
          />
        </div>

        <SoeumWaveformGraph getDbHistory={getDbHistory} threshold={threshold} isMonitoring={isMonitoring} />

        <SoeumLegalStandards currentDb={currentDb} leq1min={leq1min} isMonitoring={isMonitoring} />

        {/* Lmax Count */}
        {isMonitoring && lmaxCount > 0 && (
          <div className="rounded-2xl bg-card p-4 border border-border">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">1시간 내 Lmax 초과 횟수</span>
              <span className={cn('text-lg font-bold', lmaxCount >= 3 ? 'text-destructive' : 'text-foreground')}>
                {lmaxCount}회 {lmaxCount >= 3 && '(기준 위반)'}
              </span>
            </div>
          </div>
        )}

        {/* Control Buttons */}
        <div className="flex gap-3" data-tour="monitor-btn">
          {!isMonitoring ? (
            <Button
              onClick={handleStartMonitoring}
              className="h-14 flex-1 text-lg bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400"
            >
              <Mic className="mr-2 h-5 w-5" />
              모니터링 시작
            </Button>
          ) : (
            <Button onClick={handleStopMonitoring} variant="secondary" className="h-14 flex-1 text-lg">
              <MicOff className="mr-2 h-5 w-5" />
              모니터링 중지
            </Button>
          )}

          {isMonitoring &&
            !autoRecord &&
            (!isRecordingRef.current ? (
              <Button
                onClick={startRecording}
                className="h-14 px-6 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400"
              >
                <Circle className="mr-2 h-4 w-4 fill-current" />
                녹음
              </Button>
            ) : (
              <Button
                onClick={stopRecording}
                className="h-14 px-6 bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400"
              >
                중지
              </Button>
            ))}
        </div>

        <div data-tour="settings">
          <SoeumSettingsPanel isMonitoring={isMonitoring} currentDb={currentDb} />
        </div>

        <div data-tour="recordings">
          <SoeumRecordingsList recordings={recordings} onDelete={deleteRecording} onDownload={downloadRecording} />
        </div>

        <SoeumAutoTour />

        {/* Disclaimer */}
        <div className="rounded-2xl bg-muted/30 p-4 border border-border text-xs text-muted-foreground space-y-2">
          <p className="font-medium text-foreground">스마트폰 측정값은 참고용입니다</p>
          <p>
            dB(A) 값은 추정치이며, 일상 모니터링과 보조자료 수집에 활용하세요. 공식 기록이 필요하면 이웃사이센터에 무료
            정밀 측정을 신청할 수 있습니다.
          </p>
          <p>층간소음 상담: 이웃사이센터 1661-2642</p>
        </div>
      </main>
    </div>
  );
}
