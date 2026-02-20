// src/components/composites/TabErrorBoundary.tsx
// Tier 1 Composite — Per-tab error boundary
// Catches render errors within a single tab so other tabs remain functional.
// Usage: wrap tab screen content → <TabErrorBoundary tabName="Home">...</TabErrorBoundary>

import React from 'react';
import { View, Pressable } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Text } from '../primitives';

// ── Fallback UI ─────────────────────────────────────────────────────

function TabErrorFallback({
  tabName,
  onRetry,
}: {
  tabName: string;
  onRetry: () => void;
}) {
  return (
    <View style={styles.container}>
      <Text variant="title3" style={styles.title}>
        {tabName} ran into a problem
      </Text>
      <Text variant="body" style={styles.message}>
        Something unexpected happened. Tap below to reload this tab.
      </Text>
      <Pressable
        onPress={onRetry}
        style={styles.button}
        accessibilityRole="button"
        accessibilityLabel={`Reload ${tabName} tab`}
      >
        <Text variant="headline" style={styles.buttonText}>
          Reload
        </Text>
      </Pressable>
    </View>
  );
}

// ── Error Boundary (class component) ────────────────────────────────

interface TabErrorBoundaryProps {
  children: React.ReactNode;
  tabName: string;
}

interface TabErrorBoundaryState {
  hasError: boolean;
}

class TabErrorBoundaryClass extends React.Component<
  TabErrorBoundaryProps,
  TabErrorBoundaryState
> {
  constructor(props: TabErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): TabErrorBoundaryState {
    return { hasError: true };
  }

  handleRetry = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <TabErrorFallback
          tabName={this.props.tabName}
          onRetry={this.handleRetry}
        />
      );
    }
    return this.props.children;
  }
}

export { TabErrorBoundaryClass as TabErrorBoundary };

// ── Styles ──────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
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
