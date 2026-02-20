// src/components/primitives/RadioGroup.tsx
// Tier 0 Primitive — Controlled radio group with animated indicator
// Compound component: RadioGroup, RadioGroup.Item

import React, { memo, useCallback, createContext, useContext, useEffect } from 'react';
import { View, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { sizes } from '../../theme/tokens/sizes';
import { Text } from './Text';

// ── Context ─────────────────────────────────────────────────────────────────

interface RadioGroupContextValue {
  value: string;
  onValueChange: (value: string) => void;
  disabled: boolean;
}

const RadioGroupContext = createContext<RadioGroupContextValue>({
  value: '',
  onValueChange: () => {},
  disabled: false,
});

// ── RadioGroup.Item ─────────────────────────────────────────────────────────

interface RadioGroupItemProps {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
  style?: ViewStyle;
}

const RadioGroupItem = memo(function RadioGroupItem({
  value,
  label,
  description,
  disabled: itemDisabled,
  style,
}: RadioGroupItemProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const ctx = useContext(RadioGroupContext);
  const isSelected = ctx.value === value;
  const isDisabled = ctx.disabled || (itemDisabled ?? false);

  const scale = useSharedValue(isSelected ? 1 : 0);

  useEffect(() => {
    scale.value = withTiming(isSelected ? 1 : 0, {
      duration: 150,
      easing: Easing.out(Easing.cubic),
    });
  }, [isSelected, scale]);

  const dotStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: scale.value,
  }));

  const handlePress = useCallback(() => {
    if (!isDisabled) ctx.onValueChange(value);
  }, [isDisabled, ctx, value]);

  return (
    <Pressable
      style={[styles.item, isDisabled && styles.itemDisabled, style]}
      onPress={handlePress}
      disabled={isDisabled}
      accessibilityRole="radio"
      accessibilityState={{ selected: isSelected, disabled: isDisabled }}
      accessibilityLabel={label}
    >
      <View style={[styles.ring, isSelected && styles.ringSelected]}>
        <Animated.View style={[styles.dot, { backgroundColor: theme.colors.accent }, dotStyle]} />
      </View>
      <View style={styles.labelContainer}>
        <Text variant="body" style={styles.label}>
          {label}
        </Text>
        {description && (
          <Text variant="caption1" style={styles.description}>
            {description}
          </Text>
        )}
      </View>
    </Pressable>
  );
});
RadioGroupItem.displayName = 'RadioGroup.Item';

// ── RadioGroup ──────────────────────────────────────────────────────────────

export interface RadioGroupProps {
  value: string;
  onValueChange: (value: string) => void;
  children: React.ReactNode;
  disabled?: boolean;
  style?: ViewStyle;
  accessibilityLabel?: string;
}

function RadioGroupComponent({
  value,
  onValueChange,
  children,
  disabled = false,
  style,
  accessibilityLabel = 'Radio group',
}: RadioGroupProps): React.JSX.Element {
  return (
    <RadioGroupContext.Provider value={{ value, onValueChange, disabled }}>
      <View
        style={[styles.group, style]}
        accessibilityRole="radiogroup"
        accessibilityLabel={accessibilityLabel}
      >
        {children}
      </View>
    </RadioGroupContext.Provider>
  );
}

RadioGroupComponent.displayName = 'RadioGroup';

// ── Compound export ─────────────────────────────────────────────────────────

export const RadioGroup = Object.assign(memo(RadioGroupComponent), {
  Item: RadioGroupItem,
});

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  group: {
    gap: theme.spacing.p1,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
    paddingVertical: theme.spacing.p3,
  },
  itemDisabled: {
    opacity: 0.5,
  },
  ring: {
    width: sizes.iconMd + 2,
    height: sizes.iconMd + 2,
    borderRadius: theme.radii.full,
    borderWidth: 1.5,
    borderColor: theme.colors.separator,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringSelected: {
    borderColor: theme.colors.accent,
  },
  dot: {
    width: sizes.iconXs,
    height: sizes.iconXs,
    borderRadius: theme.radii.full,
  },
  labelContainer: {
    flex: 1,
    gap: theme.spacing.p0_5,
  },
  label: {
    color: theme.colors.label,
  },
  description: {
    color: theme.colors.secondaryLabel,
  },
}));
