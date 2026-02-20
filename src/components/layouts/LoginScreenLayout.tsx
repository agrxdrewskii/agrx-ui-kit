// src/components/layouts/LoginScreenLayout.tsx
// Tier 2 Layout — Login screen for returning users

import React, { memo, useCallback, useState } from 'react';
import { View, Pressable } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text, Input, Button, GlassCard } from '../primitives';
import { ScreenBackground } from '../primitives/ScreenBackground';

export interface LoginScreenLayoutProps {
  onLogin: (email: string, password: string) => void;
  onForgotPassword: () => void;
  onRegister: () => void;
  isLoading?: boolean;
  error?: string | null;
}

function LoginScreenLayoutComponent({
  onLogin,
  onForgotPassword,
  onRegister,
  isLoading = false,
  error,
}: LoginScreenLayoutProps): React.JSX.Element {
  const insets = useSafeAreaInsets();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = useCallback(() => {
    onLogin(email, password);
  }, [onLogin, email, password]);

  return (
    <View style={styles.root}>
      <ScreenBackground />
      <View style={[styles.content, { paddingTop: insets.top + 64, paddingBottom: insets.bottom + 32 }]}>
        {/* Header */}
        <View style={styles.header}>
          <Text variant="display" style={styles.title}>
            Welcome back
          </Text>
          <Text variant="body" style={styles.subtitle}>
            Sign in to your AGRX account
          </Text>
        </View>

        {/* Form */}
        <GlassCard style={styles.card}>
          <View style={styles.form}>
            <Input
              label="Email"
              value={email}
              onChangeText={setEmail}
              placeholder="you@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <Input
              label="Password"
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password"
              secureTextEntry
            />

            {error ? (
              <Text variant="caption1" style={styles.error}>
                {error}
              </Text>
            ) : null}

            <Pressable
              onPress={onForgotPassword}
              accessibilityLabel="Forgot password"
              accessibilityRole="link"
            >
              <Text variant="subhead" style={styles.forgotLink}>
                Forgot password?
              </Text>
            </Pressable>

            <Button
              variant="filled"
              onPress={handleLogin}
              disabled={!email || !password || isLoading}
              loading={isLoading}
            >
              Sign In
            </Button>
          </View>
        </GlassCard>

        {/* Register CTA */}
        <View style={styles.registerRow}>
          <Text variant="subhead" style={styles.registerText}>
            Don't have an account?
          </Text>
          <Pressable
            onPress={onRegister}
            accessibilityLabel="Create account"
            accessibilityRole="link"
          >
            <Text variant="subhead" style={styles.registerLink}>
              Sign Up
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

LoginScreenLayoutComponent.displayName = 'LoginScreenLayout';
export const LoginScreenLayout = memo(LoginScreenLayoutComponent);

const styles = StyleSheet.create((theme) => ({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing.screenPx,
    justifyContent: 'center',
    gap: theme.spacing.sectionGap,
  },
  header: {
    gap: theme.spacing.p2,
  },
  title: {
    color: theme.colors.headingPrimary,
  },
  subtitle: {
    color: theme.colors.secondaryLabel,
  },
  card: {
    padding: theme.spacing.cardPadding,
  },
  form: {
    gap: theme.spacing.p4,
  },
  error: {
    color: theme.colors.loss,
  },
  forgotLink: {
    color: theme.colors.accent,
    textAlign: 'right',
  },
  registerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: theme.spacing.p1,
  },
  registerText: {
    color: theme.colors.secondaryLabel,
  },
  registerLink: {
    color: theme.colors.accent,
  },
}));
