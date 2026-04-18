import { create } from 'zustand';

import type { Recording } from '~/features/soeum-monitor/hooks/use-recorder';

interface SoeumMonitorState {
  // Monitoring status
  status: string;
  permissionDenied: boolean;

  // Recordings
  recordings: Recording[];

  setStatus: (status: string) => void;
  setPermissionDenied: (denied: boolean) => void;
  addRecording: (recording: Recording) => void;
  deleteRecording: (id: string) => void;
  clearRecordings: () => void;
}

export const useSoeumMonitor = create<SoeumMonitorState>((set) => ({
  status: '아래 버튼을 눌러 시작하세요',
  permissionDenied: false,
  recordings: [],

  setStatus: (status) => set({ status }),
  setPermissionDenied: (denied) => set({ permissionDenied: denied }),
  addRecording: (recording) => set((state) => ({ recordings: [recording, ...state.recordings] })),
  deleteRecording: (id) =>
    set((state) => {
      const recording = state.recordings.find((r) => r.id === id);
      if (recording) {
        URL.revokeObjectURL(recording.url);
      }
      return { recordings: state.recordings.filter((r) => r.id !== id) };
    }),
  clearRecordings: () =>
    set((state) => {
      state.recordings.forEach((r) => URL.revokeObjectURL(r.url));
      return { recordings: [] };
    }),
}));
