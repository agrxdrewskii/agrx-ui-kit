// src/components/primitives/Spinner.tsx
// Tier 0 Primitive — Loading spinner component

import React, { memo } from 'react';
import { View, ActivityIndicator, type ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

export interface SpinnerProps {
  children?: React.ReactNode;
  style?: ViewStyle;
  size?: 'small' | 'medium' | 'large';
}

function SpinnerComponent({ children, style, size = 'medium' }: SpinnerProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const dimension = size === 'small' ? 24 : size === 'large' ? 48 : 32;

  return (
    <View
      style={[styles.container, style]}
      accessibilityLabel="Loading"
      accessibilityRole="progressbar"
    >
      <ActivityIndicator size={dimension} color={theme.colors.accent} />
      {children}
    </View>
  );
}

SpinnerComponent.displayName = 'Spinner';

export const Spinner = memo(SpinnerComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.p4,
  },
}));
