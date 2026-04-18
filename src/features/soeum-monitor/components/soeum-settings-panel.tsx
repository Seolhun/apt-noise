'use client';

import { FolderOpen, RotateCcw } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';

import { useSoeumSettings } from '~/shared/stores';
import { Button } from '~/shared/ui/button';
import { Label } from '~/shared/ui/label';
import { Slider } from '~/shared/ui/slider';
import { Switch } from '~/shared/ui/switch';
import { Tooltip } from '~/shared/ui/tooltip';

const DEFAULTS = {
  threshold: 39,
  holdTime: 10,
  calibrationOffset: 0,
  autoRecord: true,
  autoDownload: false,
  videoMode: true,
} as const;

interface SoeumSettingsPanelProps {
  isMonitoring: boolean;
  currentDb?: number;
}

export function SoeumSettingsPanel({ isMonitoring, currentDb }: SoeumSettingsPanelProps) {
  const {
    threshold,
    setThreshold,
    holdTime,
    setHoldTime,
    calibrationOffset,
    setCalibrationOffset,
    autoRecord,
    setAutoRecord,
    autoDownload,
    setAutoDownload,
    videoMode,
    setVideoMode,
    saveDirHandle,
    setSaveDirHandle,
  } = useSoeumSettings();

  const handleSelectDir = useCallback(async () => {
    if (!('showDirectoryPicker' in window)) return;
    try {
      const handle = await (
        window as Window & { showDirectoryPicker: () => Promise<FileSystemDirectoryHandle> }
      ).showDirectoryPicker();
      setSaveDirHandle(handle);
    } catch {
      // User cancelled
    }
  }, [setSaveDirHandle]);

  const [supportsDirectoryPicker, setSupportsDirectoryPicker] = useState(false);

  useEffect(() => {
    setSupportsDirectoryPicker('showDirectoryPicker' in window);
  }, []);

  return (
    <div className="rounded-2xl bg-card p-4 border border-border overflow-hidden">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-muted-foreground">설정</h3>
        <button
          className="flex items-center gap-1 text-xs text-muted-foreground/60 hover:text-muted-foreground transition-colors"
          onClick={() => {
            setThreshold(DEFAULTS.threshold);
            setHoldTime(DEFAULTS.holdTime);
            setCalibrationOffset(DEFAULTS.calibrationOffset);
            setAutoRecord(DEFAULTS.autoRecord);
            setAutoDownload(DEFAULTS.autoDownload);
            if (!isMonitoring) setVideoMode(DEFAULTS.videoMode);
          }}
        >
          <RotateCcw className="h-3 w-3" />
          기본값 복원
        </button>
      </div>
      <div className="space-y-6">
        {/* Threshold */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Label className="text-sm">감지 임계값</Label>
              <Tooltip text="이 소리 크기를 넘으면 자동으로 녹음이 시작돼요. 층간소음 기준(주간 39dB, 야간 34dB)에 맞춰져 있어요." />
            </span>
            <span className="text-sm font-mono text-muted-foreground">{threshold} dB(A)</span>
          </div>
          <Slider
            value={[threshold]}
            onValueChange={([value]) => setThreshold(value)}
            min={20}
            max={110}
            step={1}
            className="touch-manipulation"
          />
          <div className="flex justify-between text-xs text-muted-foreground/50">
            <span>추천: 주간 39 / 야간 34</span>
            {threshold !== DEFAULTS.threshold && (
              <button className="text-primary/60 hover:text-primary" onClick={() => setThreshold(DEFAULTS.threshold)}>
                추천값
              </button>
            )}
          </div>
        </div>

        {/* Hold Time */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Label className="text-sm">녹음 유지 시간</Label>
              <Tooltip text="소음이 멈춘 뒤에도 이 시간만큼 더 녹음해요. 소음이 간헐적으로 반복되면 한 파일로 이어서 녹음돼요." />
            </span>
            <span className="text-sm font-mono text-muted-foreground">{holdTime}초</span>
          </div>
          <Slider
            value={[holdTime]}
            onValueChange={([value]) => setHoldTime(value)}
            min={5}
            max={60}
            step={1}
            className="touch-manipulation"
          />
          <div className="flex justify-between text-xs text-muted-foreground/50">
            <span>추천: 10초</span>
            {holdTime !== DEFAULTS.holdTime && (
              <button className="text-primary/60 hover:text-primary" onClick={() => setHoldTime(DEFAULTS.holdTime)}>
                추천값
              </button>
            )}
          </div>
        </div>

        {/* Calibration */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Label className="text-sm">소리 보정</Label>
              <Tooltip text="조용한 환경에서 '자동 보정' 버튼을 누르면 자동으로 맞춰줍니다. 수동으로 조절할 수도 있어요." />
            </span>
            <span className="text-sm font-mono text-muted-foreground">
              {calibrationOffset > 0 ? '+' : ''}
              {calibrationOffset} dB
            </span>
          </div>
          <Slider
            value={[calibrationOffset]}
            onValueChange={([value]) => setCalibrationOffset(value)}
            min={-60}
            max={30}
            step={1}
            className="touch-manipulation"
          />
          <div className="flex items-center gap-2">
            {isMonitoring && currentDb !== undefined && (
              <Button
                variant="secondary"
                size="sm"
                className="text-xs flex-1"
                onClick={() => {
                  const targetDb = 35;
                  const adjustment = targetDb - currentDb;
                  setCalibrationOffset(Math.round(calibrationOffset + adjustment));
                }}
              >
                자동 보정 (지금 조용하다면 눌러주세요)
              </Button>
            )}
            {calibrationOffset !== DEFAULTS.calibrationOffset && (
              <button
                className="text-xs text-primary/60 hover:text-primary shrink-0"
                onClick={() => setCalibrationOffset(DEFAULTS.calibrationOffset)}
              >
                초기화
              </button>
            )}
          </div>
          <p className="text-xs text-muted-foreground/50">추천: 0 (자동 보정 후 조절)</p>
        </div>

        {/* Toggles — 영상녹화 → 자동녹음 → 자동다운로드 순서 */}
        <div className="flex items-center justify-between">
          <div>
            <Label htmlFor="video-mode" className="text-sm cursor-pointer">
              영상 녹화
            </Label>
            <p className="text-xs text-muted-foreground mt-0.5">카메라+마이크로 장소 보조자료 녹화</p>
          </div>
          <Switch id="video-mode" checked={videoMode} onCheckedChange={setVideoMode} disabled={isMonitoring} />
        </div>

        <div className="flex items-center justify-between">
          <Label htmlFor="auto-record" className="text-sm cursor-pointer">
            자동 녹음
          </Label>
          <Switch id="auto-record" checked={autoRecord} onCheckedChange={setAutoRecord} />
        </div>

        <div className="flex items-center justify-between">
          <Label htmlFor="auto-download" className="text-sm cursor-pointer">
            자동 다운로드
          </Label>
          <Switch id="auto-download" checked={autoDownload} onCheckedChange={setAutoDownload} />
        </div>

        {/* Save Directory */}
        {supportsDirectoryPicker && (
          <div className="space-y-3" data-tour="save-folder">
            <Label className="text-sm">저장 폴더</Label>
            <div className="flex items-center gap-3">
              <Button variant="secondary" size="sm" className="text-xs" onClick={handleSelectDir}>
                <FolderOpen className="mr-1.5 h-3.5 w-3.5" />
                폴더 선택
              </Button>
              <span className="min-w-0 flex-1 text-xs text-muted-foreground truncate">
                {saveDirHandle ? `📁 ${saveDirHandle.name}/` : '미설정 (다운로드 폴더)'}
              </span>
              {saveDirHandle && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-xs text-muted-foreground"
                  onClick={() => setSaveDirHandle(null)}
                >
                  해제
                </Button>
              )}
            </div>
            <p className="text-xs text-muted-foreground">
              녹음/영상 파일이 선택한 폴더에 자동 저장됩니다. 바탕화면이나 다운로드 폴더는 선택 불가 — 새 폴더를 만들어
              선택하세요.
            </p>
          </div>
        )}
      </div>

      {/* Legal Standards Auto-switch Notice */}
      <div className="mt-6 pt-4 border-t border-border" data-tour="legal-notice">
        <h4 className="text-xs font-medium text-muted-foreground mb-2">층간소음 법적 기준 (자동 적용)</h4>
        <div className="grid grid-cols-3 gap-1.5 text-xs">
          <div className="text-muted-foreground" />
          <div className="text-center text-muted-foreground">주간 06~22시</div>
          <div className="text-center text-muted-foreground">야간 22~06시</div>
          <div className="text-muted-foreground">1분 Leq</div>
          <div className="text-center font-mono">39 dB</div>
          <div className="text-center font-mono">34 dB</div>
          <div className="text-muted-foreground">Lmax</div>
          <div className="text-center font-mono">57 dB</div>
          <div className="text-center font-mono">52 dB</div>
        </div>
        <p className="text-xs text-primary/80 mt-2">현재 시간에 따라 기준이 자동 전환됩니다</p>
      </div>
    </div>
  );
}
