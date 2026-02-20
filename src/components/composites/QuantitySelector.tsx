// src/components/composites/QuantitySelector.tsx
// Tier 1 Composite — Quantity input with preset pills and stepper for ladder orders

import React, { memo, useCallback } from 'react';
import { Pressable, TextInput, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '../primitives';

const DEFAULT_PRESETS = [1, 5, 10, 25];

export interface QuantitySelectorProps {
  quantity: number;
  onQuantityChange: (qty: number) => void;
  presets?: number[];
}

function QuantitySelectorComponent({
  quantity,
  onQuantityChange,
  presets = DEFAULT_PRESETS,
}: QuantitySelectorProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const handleDecrement = useCallback(() => {
    if (quantity > 1) {
      onQuantityChange(quantity - 1);
    }
  }, [quantity, onQuantityChange]);

  const handleIncrement = useCallback(() => {
    onQuantityChange(quantity + 1);
  }, [quantity, onQuantityChange]);

  const handlePresetPress = useCallback(
    (preset: number) => {
      onQuantityChange(preset);
    },
    [onQuantityChange],
  );

  const handleTextChange = useCallback(
    (text: string) => {
      const num = parseInt(text, 10);
      if (!isNaN(num) && num > 0) {
        onQuantityChange(num);
      }
    },
    [onQuantityChange],
  );

  return (
    <View style={styles.container}>
      {/* Preset pills */}
      <View style={styles.presetsRow}>
        {presets.map((preset) => {
          const isSelected = preset === quantity;
          return (
            <Pressable
              key={preset}
              onPress={() => handlePresetPress(preset)}
              accessibilityLabel={`Set quantity to ${preset}`}
              accessibilityRole="button"
              style={[styles.presetPill, isSelected && styles.presetPillSelected]}
            >
              {isSelected && <View style={styles.presetSelectedTint} />}
              <Text
                variant="caption1"
                style={isSelected ? styles.presetTextSelected : styles.presetText}
              >
                {preset}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* Custom input + stepper */}
      <View style={styles.stepperRow}>
        {/* Decrement */}
        <Pressable
          onPress={handleDecrement}
            accessibilityLabel="Decrease quantity"
            accessibilityRole="button"
            accessibilityState={{ disabled: quantity <= 1 }}
            style={[styles.stepperButton, quantity <= 1 && styles.stepperDisabled]}
            disabled={quantity <= 1}
        >
          <Ionicons name="remove" size={18} color={theme.colors.label} />
        </Pressable>

        {/* TextInput */}
        <TextInput
          value={String(quantity)}
          onChangeText={handleTextChange}
          keyboardType="number-pad"
          style={[styles.input, { color: theme.colors.label }]}
          accessibilityLabel={`Quantity: ${quantity}`}
          selectTextOnFocus
        />

        {/* Increment */}
        <Pressable
          onPress={handleIncrement}
          accessibilityLabel="Increase quantity"
          accessibilityRole="button"
          style={styles.stepperButton}
        >
          <Ionicons name="add" size={18} color={theme.colors.label} />
        </Pressable>
      </View>
    </View>
  );
}

QuantitySelectorComponent.displayName = 'QuantitySelector';

export const QuantitySelector = memo(QuantitySelectorComponent);
export default QuantitySelector;

const styles = StyleSheet.create((theme) => ({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
  },
  presetsRow: {
    flexDirection: 'row',
    gap: theme.spacing.p2,
  },
  presetPill: {
    paddingHorizontal: theme.spacing.p3,
    paddingVertical: theme.spacing.p1,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.secondaryBackground,
    overflow: 'hidden',
  },
  presetPillSelected: {
    backgroundColor: theme.colors.accent,
  },
  presetSelectedTint: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: theme.colors.accent,
    opacity: 0.15,
  },
  presetText: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.secondaryLabel,
  },
  presetTextSelected: {
    ...theme.typography.caption1Bold,
    color: theme.colors.accentButtonText,
  },
  stepperRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p1,
  },
  stepperButton: {
    width: theme.sizes.avatarSm,
    height: theme.sizes.avatarSm,
    borderRadius: theme.radii.sm,
    borderWidth: 0.5,
    borderColor: theme.colors.separator,
    backgroundColor: theme.colors.secondaryBackground,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepperDisabled: {
    opacity: 0.35,
  },
  input: {
    width: 52,
    height: theme.sizes.avatarSm,
    borderRadius: theme.radii.sm,
    borderWidth: 0.5,
    borderColor: theme.colors.inputBorder,
    backgroundColor: theme.colors.secondaryBackground,
    textAlign: 'center',
    ...theme.typography.subheadSemiBold,
    fontFamily: theme.fontFamily.mono,
    paddingVertical: 0,
  },
}));
