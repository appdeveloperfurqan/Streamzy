import { create } from 'zustand';

interface UIState {
    theme: 'light' | 'dark';
    isDrawerOpen: boolean;
    activeModal: string | null;
    toggleTheme: () => void;
    setTheme: (theme: 'light' | 'dark') => void;
    setDrawerOpen: (isOpen: boolean) => void;
    setActiveModal: (modalId: string | null) => void;
}

export const useUIStore = create<UIState>((set) => ({
    theme: 'dark',
    isDrawerOpen: false,
    activeModal: null,
    toggleTheme: () => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
    setTheme: (theme) => set({ theme }),
    setDrawerOpen: (isOpen) => set({ isDrawerOpen: isOpen }),
    setActiveModal: (modalId) => set({ activeModal: modalId }),
}));
