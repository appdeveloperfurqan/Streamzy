import { create } from 'zustand';

interface Stream {
    id: string;
    hostId: string;
    hostName: string;
    title: string;
    viewerCount: number;
    category: string;
    thumbnail?: string;
}

interface StreamState {
    currentStream: Stream | null;
    isLive: boolean;
    streams: Stream[];
    setStreams: (streams: Stream[]) => void;
    setCurrentStream: (stream: Stream | null) => void;
    setLiveStatus: (isLive: boolean) => void;
}

export const useStreamStore = create<StreamState>((set) => ({
    currentStream: null,
    isLive: false,
    streams: [],
    setStreams: (streams) => set({ streams }),
    setCurrentStream: (stream) => set({ currentStream: stream }),
    setLiveStatus: (isLive) => set({ isLive }),
}));
