import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SoeumSettingsState {
  threshold: number;
  holdTime: number;
  calibrationOffset: number;
  autoRecord: boolean;
  autoDownload: boolean;
  videoMode: boolean;
  // saveDirHandle is not serializable — kept in runtime only
  saveDirHandle: FileSystemDirectoryHandle | null;

  setThreshold: (value: number) => void;
  setHoldTime: (value: number) => void;
  setCalibrationOffset: (value: number) => void;
  setAutoRecord: (value: boolean) => void;
  setAutoDownload: (value: boolean) => void;
  setVideoMode: (value: boolean) => void;
  setSaveDirHandle: (handle: FileSystemDirectoryHandle | null) => void;
}

export const useSoeumSettings = create<SoeumSettingsState>()(
  persist(
    (set) => ({
      threshold: 39,
      holdTime: 10,
      calibrationOffset: 0,
      autoRecord: true,
      autoDownload: false,
      videoMode: true,
      saveDirHandle: null,

      setThreshold: (value) => set({ threshold: value }),
      setHoldTime: (value) => set({ holdTime: value }),
      setCalibrationOffset: (value) => set({ calibrationOffset: value }),
      setAutoRecord: (value) => set({ autoRecord: value }),
      setAutoDownload: (value) => set({ autoDownload: value }),
      setVideoMode: (value) => set({ videoMode: value }),
      setSaveDirHandle: (handle) => set({ saveDirHandle: handle }),
    }),
    {
      name: 'soeum-settings',
      partialize: (state) => ({
        threshold: state.threshold,
        holdTime: state.holdTime,
        calibrationOffset: state.calibrationOffset,
        autoRecord: state.autoRecord,
        autoDownload: state.autoDownload,
        videoMode: state.videoMode,
        // saveDirHandle excluded — not serializable
      }),
    },
  ),
);
