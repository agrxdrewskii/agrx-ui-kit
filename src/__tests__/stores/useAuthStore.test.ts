// src/__tests__/stores/useAuthStore.test.ts

import { act, renderHook } from '@testing-library/react-native';
import { useAuthStore } from '@/stores/useAuthStore';

const mockUser = {
  id: 'u1',
  email: 'trader@agrx.io',
  name: 'Alex Trader',
  accountType: 'retail' as const,
};

// Reset store to initial state before each test
beforeEach(() => {
  act(() => {
    useAuthStore.getState().logout();
  });
});

describe('useAuthStore', () => {
  describe('initial state', () => {
    it('starts unauthenticated', () => {
      const { result } = renderHook(() => useAuthStore());
      expect(result.current.isAuthenticated).toBe(false);
      expect(result.current.user).toBeNull();
    });
  });

  describe('login', () => {
    it('sets isAuthenticated=true and stores user', () => {
      const { result } = renderHook(() => useAuthStore());
      act(() => {
        result.current.login(mockUser);
      });
      expect(result.current.isAuthenticated).toBe(true);
      expect(result.current.user).toEqual(mockUser);
    });

    it('handles login with null user (guest auth)', () => {
      const { result } = renderHook(() => useAuthStore());
      act(() => {
        result.current.login(null);
      });
      expect(result.current.isAuthenticated).toBe(true);
      expect(result.current.user).toBeNull();
    });
  });

  describe('logout', () => {
    it('resets to initial state', () => {
      const { result } = renderHook(() => useAuthStore());
      act(() => {
        result.current.login(mockUser);
        result.current.logout();
      });
      expect(result.current.isAuthenticated).toBe(false);
      expect(result.current.user).toBeNull();
    });
  });

  describe('updateUser', () => {
    it('merges partial updates onto existing user', () => {
      const { result } = renderHook(() => useAuthStore());
      act(() => {
        result.current.login(mockUser);
        result.current.updateUser({ name: 'New Name', twoFactorEnabled: true });
      });
      expect(result.current.user?.name).toBe('New Name');
      expect(result.current.user?.twoFactorEnabled).toBe(true);
      expect(result.current.user?.email).toBe(mockUser.email);
    });

    it('is a no-op when user is null', () => {
      const { result } = renderHook(() => useAuthStore());
      act(() => {
        result.current.updateUser({ name: 'Ghost' });
      });
      expect(result.current.user).toBeNull();
    });
  });

  describe('updateUserField', () => {
    it('updates a single field by key', () => {
      const { result } = renderHook(() => useAuthStore());
      act(() => {
        result.current.login(mockUser);
        result.current.updateUserField('accountType', 'day_trader');
      });
      expect(result.current.user?.accountType).toBe('day_trader');
      expect(result.current.user?.name).toBe(mockUser.name);
    });

    it('is a no-op when user is null', () => {
      const { result } = renderHook(() => useAuthStore());
      act(() => {
        result.current.updateUserField('name', 'Ghost');
      });
      expect(result.current.user).toBeNull();
    });

    it('can set optional fields like phone', () => {
      const { result } = renderHook(() => useAuthStore());
      act(() => {
        result.current.login(mockUser);
        result.current.updateUserField('phone', '+30 210 000 0000');
      });
      expect(result.current.user?.phone).toBe('+30 210 000 0000');
    });
  });
});
