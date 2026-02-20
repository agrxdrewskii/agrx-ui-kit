// src/components/composites/ThemedButton.tsx
// Tier 1 Composite - Button that uses market-aware ColorPalette

import React, { memo } from 'react';
import { View } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Button, type ButtonVariant } from '../primitives';
import { useColorPalette } from '../../hooks/useColorPalette';

export interface ThemedButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  style?: ViewStyle;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
}

function ThemedButtonComponent({
  children,
  variant = 'filled',
  style,
  onPress,
  disabled = false,
  loading = false,
}: ThemedButtonProps): React.JSX.Element {
  const colors = useColorPalette();

  // Map button variant to market-aware color
  const getVariantColor = (buttonVariant: ButtonVariant): string => {
    if (buttonVariant === 'filled') {
      return colors.accent;
    }
    return colors.textSecondary;
  };

  return (
    <View style={styles.container}>
      <Button
        variant={variant}
        style={{ ...styles.button, backgroundColor: getVariantColor(variant), ...style }}
        onPress={onPress}
        disabled={disabled || loading}
      >
        {loading ? '...' : children}
      </Button>
    </View>
  );
}

ThemedButtonComponent.displayName = 'ThemedButton';
export const ThemedButton = memo(ThemedButtonComponent);

const styles = StyleSheet.create(() => ({
  container: {},
  button: {},
}));
