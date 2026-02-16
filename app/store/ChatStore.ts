import { create } from 'zustand';

interface Message {
    id: string;
    userId: string;
    username: string;
    text: string;
    timestamp: number;
}

interface ChatState {
    messages: Message[];
    addMessage: (message: Message) => void;
    clearMessages: () => void;
}

export const useChatStore = create<ChatState>((set) => ({
    messages: [],
    addMessage: (message) => set((state) => ({ messages: [...state.messages, message] })),
    clearMessages: () => set({ messages: [] }),
}));
