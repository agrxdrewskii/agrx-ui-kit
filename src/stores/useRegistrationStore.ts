// src/stores/useRegistrationStore.ts
// Zustand store for multi-step registration flow

import { create } from 'zustand';

interface RegistrationState {
  email: string;
  password: string;
  confirmPassword: string;
  agreedToTerms: boolean;
  subscribedToNewsletter: boolean;
  currentStep: number;
  totalSteps: number;
}

interface RegistrationActions {
  setEmail: (email: string) => void;
  setPassword: (password: string) => void;
  setConfirmPassword: (password: string) => void;
  setAgreedToTerms: (agreed: boolean) => void;
  setSubscribedToNewsletter: (subscribed: boolean) => void;
  nextStep: () => void;
  previousStep: () => void;
  reset: () => void;
}

export const useRegistrationStore = create<RegistrationState & RegistrationActions>()((set) => ({
  email: '',
  password: '',
  confirmPassword: '',
  agreedToTerms: false,
  subscribedToNewsletter: true,
  currentStep: 1,
  totalSteps: 5,
  setEmail: (email) => set({ email }),
  setPassword: (password) => set({ password }),
  setConfirmPassword: (confirmPassword) => set({ confirmPassword }),
  setAgreedToTerms: (agreedToTerms) => set({ agreedToTerms }),
  setSubscribedToNewsletter: (subscribedToNewsletter) => set({ subscribedToNewsletter }),
  nextStep: () => set((state) => ({ currentStep: Math.min(state.currentStep + 1, state.totalSteps) })),
  previousStep: () => set((state) => ({ currentStep: Math.max(state.currentStep - 1, 1) })),
  reset: () => set({
    email: '',
    password: '',
    confirmPassword: '',
    agreedToTerms: false,
    subscribedToNewsletter: true,
    currentStep: 1,
  }),
}));
