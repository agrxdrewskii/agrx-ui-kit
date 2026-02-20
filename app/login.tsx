// app/login.tsx
// Login screen for returning users

import React, { useCallback } from 'react';
import { useRouter } from 'expo-router';
import { useAuthStore } from '@/stores/useAuthStore';
import { LoginScreenLayout } from '@/components/layouts/LoginScreenLayout';
import { TabErrorBoundary } from '@/components/composites/TabErrorBoundary' ; 

export default function LoginScreen() {
  const router = useRouter();
  const login = useAuthStore((s) => s.login);

  const handleLogin = useCallback(
    (email: string, _password: string) => {
      // Mock login — replace with real auth
      login({
        id: '1',
        email,
        name: email.split('@')[0] ?? 'User',
      });
      router.replace('/');
    },
    [login, router],
  );

  const handleForgotPassword = useCallback(() => {
    // TODO: Navigate to forgot password flow
  }, []);

  const handleRegister = useCallback(() => {
    router.push('/register-email');
  }, [router]);

  return (
    <TabErrorBoundary tabName="Login">
      <LoginScreenLayout
        onLogin={handleLogin}
        onForgotPassword={handleForgotPassword}
        onRegister={handleRegister}
      />
    </TabErrorBoundary>
  );
}
