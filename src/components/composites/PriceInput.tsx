// src/components/composites/PriceInput.tsx
// Tier 1 Composite — Price input for limit/stop-loss orders

import React, { memo, useCallback } from 'react';
import { View } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Text, Input } from '../primitives';

export interface PriceInputProps {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  placeholder?: string;
  currency?: string;
  error?: string;
  style?: ViewStyle;
}

function PriceInputComponent({
  value,
  onChange,
  label,
  placeholder = '0.00',
  currency = '€',
  error,
  style,
}: PriceInputProps): React.JSX.Element {
  const handleChange = useCallback(
    (text: string) => {
      // Allow only valid decimal numbers
      const cleaned = text.replace(/[^0-9.]/g, '');
      const parts = cleaned.split('.');
      const formatted = parts.length > 2
        ? `${parts[0]}.${parts.slice(1).join('')}`
        : cleaned;
      onChange(formatted);
    },
    [onChange],
  );

  return (
    <View
      style={[styles.container, style]}
      accessibilityLabel={label ?? 'Price input'}
    >
      {label && (
        <Text variant="caption1" style={styles.label}>
          {label}
        </Text>
      )}
      <View style={styles.row}>
        <Text variant="title3" style={styles.currency}>
          {currency}
        </Text>
        <View style={styles.inputContainer}>
          <Input
            value={value}
            onChangeText={handleChange}
            placeholder={placeholder}
            keyboardType="decimal-pad"
            error={!!error}
          />
        </View>
      </View>
    </View>
  );
}

PriceInputComponent.displayName = 'PriceInput';

export const PriceInput = memo(PriceInputComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    gap: theme.spacing.p2,
  },
  label: {
    color: theme.colors.secondaryLabel,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  currency: {
    color: theme.colors.label,
  },
  inputContainer: {
    flex: 1,
  },
}));
