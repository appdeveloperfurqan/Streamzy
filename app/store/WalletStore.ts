import { create } from 'zustand';

interface Transaction {
    id: string;
    amount: number;
    type: 'purchase' | 'gift_sent' | 'gift_received';
    timestamp: number;
    description: string;
}

interface WalletState {
    balance: number;
    transactions: Transaction[];
    setBalance: (balance: number) => void;
    addTransaction: (transaction: Transaction) => void;
}

export const useWalletStore = create<WalletState>((set) => ({
    balance: 0,
    transactions: [],
    setBalance: (balance) => set({ balance }),
    addTransaction: (transaction) => set((state) => ({ transactions: [transaction, ...state.transactions] })),
}));
