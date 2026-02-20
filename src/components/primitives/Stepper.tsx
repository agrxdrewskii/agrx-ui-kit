// src/components/primitives/Stepper.tsx
// Tier 0 Primitive — Increment/decrement stepper

import React, { memo, useState, useCallback } from 'react';
import { View, Pressable, type ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Text } from './Text';

export interface StepperProps {
  children?: React.ReactNode;
  style?: ViewStyle;
  value?: number;
  max?: number;
  step?: number;
  onValueChange?: (value: number) => void;
}

function StepperComponent({ children, style, value = 0, max = 100, step = 1, onValueChange }: StepperProps): React.JSX.Element {
  const [internalValue, setInternalValue] = useState(value);

  const handleIncrement = useCallback(() => {
    const newValue = Math.min(internalValue + step, max);
    setInternalValue(newValue);
    onValueChange?.(newValue);
  }, [internalValue, step, max, onValueChange]);

  const handleDecrement = useCallback(() => {
    const newValue = Math.max(internalValue - step, 0);
    setInternalValue(newValue);
    onValueChange?.(newValue);
  }, [internalValue, step, onValueChange]);

  return (
    <View style={[styles.container, style]}>
      {children}
      <Pressable
        onPress={handleDecrement}
        accessibilityRole="button"
        accessibilityLabel="Decrease value"
      >
        <View style={styles.button}>
          <Text variant="title3" style={styles.buttonText}>-</Text>
        </View>
      </Pressable>
      <View style={styles.valueContainer}>
        <Text variant="title3" style={styles.value}>{internalValue}</Text>
      </View>
      <Pressable
        onPress={handleIncrement}
        accessibilityRole="button"
        accessibilityLabel="Increase value"
      >
        <View style={styles.button}>
          <Text variant="title3" style={styles.buttonText}>+</Text>
        </View>
      </Pressable>
    </View>
  );
}

StepperComponent.displayName = 'Stepper';

export const Stepper = memo(StepperComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
    backgroundColor: theme.colors.secondaryBackground,
    borderRadius: theme.radii.md,
    padding: theme.spacing.p2,
  },
  button: {
    width: 36,
    height: 36,
    borderRadius: theme.radii.sm,
    backgroundColor: theme.colors.secondaryBackground,
    borderWidth: 0.5,
    borderColor: theme.colors.separator,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: theme.colors.label,
  },
  valueContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  value: {
    color: theme.colors.label,
  },
}));
