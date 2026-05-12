import { create } from 'zustand';
import type { User } from '../types';
import { MOCK_ADMIN, MOCK_USER } from '../data/mockData';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,

  login: (email, _password) => {
    if (email === 'admin@dental.com') {
      set({ user: MOCK_ADMIN, isAuthenticated: true });
      return true;
    }
    if (email.includes('@')) {
      set({ user: MOCK_USER, isAuthenticated: true });
      return true;
    }
    return false;
  },

  logout: () => set({ user: null, isAuthenticated: false }),
}));