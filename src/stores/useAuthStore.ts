// src/stores/useAuthStore.ts
// Zustand store for authentication state

import { create } from 'zustand';

interface LinkedBank {
  id: string;
  name: string;
  last4: string;
}

interface AuthUser {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  accountType?: 'retail' | 'day_trader' | 'options' | 'futures';
  idCardVerified?: boolean;
  twoFactorEnabled?: boolean;
  phone?: string;
  greekIdVerified?: boolean;
  linkedBanks?: LinkedBank[];
  advancedPermissions?: string[];
}

interface AuthState {
  isAuthenticated: boolean;
  user: AuthUser | null;
}

interface AuthActions {
  login: (user: AuthUser | null) => void;
  logout: () => void;
  updateUser: (updates: Partial<AuthUser>) => void;
  updateUserField: <K extends keyof AuthUser>(
    field: K,
    value: AuthUser[K],
  ) => void;
}

export const useAuthStore = create<AuthState & AuthActions>()((set) => ({
  isAuthenticated: false,
  user: null,
  login: (user) => set({ isAuthenticated: true, user }),
  logout: () => set({ isAuthenticated: false, user: null }),
  updateUser: (updates) =>
    set((state) => ({
      user: state.user ? { ...state.user, ...updates } : null,
    })),
  updateUserField: (field, value) =>
    set((state) => ({
      user: state.user ? { ...state.user, [field]: value } : null,
    })),
}));
