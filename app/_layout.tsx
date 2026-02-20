// app/_layout.tsx
// Root layout for AGRX app — wraps the entire app in AppLayout and defines the root Stack navigator

// MUST import theme first — this runs StyleSheet.configure() which registers all themes
import '@/theme';

import React from 'react';
import { View, Pressable } from 'react-native';
import { Stack } from 'expo-router';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { AppLayout } from '@/components/layouts/AppLayout';
import { Text } from '@/components/primitives';

// ── Error Boundary ──────────────────────────────────────────────────
// Catches render errors in any child screen and shows a recovery UI
// instead of crashing the entire app.

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

class AppErrorBoundary extends React.Component<{ children: React.ReactNode }, ErrorBoundaryState> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return <ErrorFallback onRetry={this.handleRetry} />;
    }
    return this.props.children;
  }
}

function ErrorFallback({ onRetry }: { onRetry: () => void }) {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { theme } = useUnistyles();

  return (
    <View style={errorStyles.container}>
      <Text variant="title2" style={errorStyles.title}>
        Something went wrong
      </Text>
      <Text variant="body" style={errorStyles.message}>
        The app ran into an unexpected error. Tap below to try again.
      </Text>
      <Pressable
        onPress={onRetry}
        style={errorStyles.button}
        accessibilityRole="button"
        accessibilityLabel="Try again"
      >
        <Text variant="headline" style={errorStyles.buttonText}>
          Try Again
        </Text>
      </Pressable>
    </View>
  );
}

const errorStyles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.p6,
    gap: theme.spacing.p4,
  },
  title: {
    color: theme.colors.label,
    textAlign: 'center',
  },
  message: {
    color: theme.colors.secondaryLabel,
    textAlign: 'center',
  },
  button: {
    backgroundColor: theme.colors.accent,
    paddingHorizontal: theme.spacing.buttonPx,
    paddingVertical: theme.spacing.buttonPy,
    borderRadius: theme.radii.md,
    marginTop: theme.spacing.p4,
  },
  buttonText: {
    color: theme.colors.accentButtonText,
    textAlign: 'center',
  },
}));

// ── Root Layout ─────────────────────────────────────────────────────

export default function RootLayout() {
  return (
    <AppErrorBoundary>
      <AppLayout>
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: 'transparent' as const },
          }}
        >
          {/* Registration flow — slide transitions */}
          <Stack.Screen name="register-email" options={{ animation: 'slide_from_right' }} />
          <Stack.Screen name="register-password" options={{ animation: 'slide_from_right' }} />
          <Stack.Screen
            name="register-confirm-password"
            options={{ animation: 'slide_from_right' }}
          />
          <Stack.Screen name="register-terms" options={{ animation: 'slide_from_right' }} />
          <Stack.Screen name="onboarding" options={{ animation: 'fade' }} />
        </Stack>
      </AppLayout>
    </AppErrorBoundary>
  );
}
