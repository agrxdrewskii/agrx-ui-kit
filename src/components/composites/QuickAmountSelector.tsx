// src/components/composites/QuickAmountSelector.tsx
// Tier 1 Composite — Quick pre-set amount selector for buy orders

import React, { memo, useCallback } from 'react';
import { View, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text } from '../primitives';
import { usePress } from '../../hooks/usePress';

const QUICK_AMOUNTS = [1, 5, 10, 25, 50, 100] as const;

interface QuickAmountPillProps {
  amount: number;
  currency: string;
  isSelected: boolean;
  onPress: () => void;
  accentColor: string;
  tertiaryBg: string;
  accentTextColor: string;
  labelColor: string;
  monoFont: string;
}

const QuickAmountPill = memo(function QuickAmountPill({
  amount,
  currency,
  isSelected,
  onPress,
  accentColor,
  tertiaryBg,
  accentTextColor,
  labelColor,
  monoFont,
}: QuickAmountPillProps) {
  const { animatedStyle, pressHandlers } = usePress('chip');
  return (
    <Animated.View style={animatedStyle}>
      <Pressable
        onPress={onPress}
        {...pressHandlers}
        style={[
          styles.pill,
          { backgroundColor: isSelected ? accentColor : tertiaryBg },
        ]}
        accessibilityLabel={`${currency}${amount}`}
        accessibilityRole="radio"
        accessibilityState={{ selected: isSelected }}
      >
        <Text
          variant={isSelected ? 'subheadSemiBold' : 'subhead'}
          style={{
            color: isSelected ? accentTextColor : labelColor,
            fontFamily: monoFont,
          }}
        >
          {currency}{amount}
        </Text>
      </Pressable>
    </Animated.View>
  );
});

export interface QuickAmountSelectorProps {
  selected: number | null;
  onSelect: (amount: number) => void;
  currency?: string;
  style?: ViewStyle;
}

function QuickAmountSelectorComponent({
  selected,
  onSelect,
  currency = '€',
  style,
}: QuickAmountSelectorProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const handleSelect = useCallback(
    (amount: number) => {
      onSelect(amount);
    },
    [onSelect],
  );

  return (
    <View
      style={[styles.container, style]}
      accessibilityRole="radiogroup"
      accessibilityLabel="Select amount"
    >
      {QUICK_AMOUNTS.map((amount) => (
        <QuickAmountPill
          key={amount}
          amount={amount}
          currency={currency}
          isSelected={selected === amount}
          onPress={() => handleSelect(amount)}
          accentColor={theme.colors.accent}
          tertiaryBg={theme.colors.tertiaryBackground}
          accentTextColor={theme.colors.accentButtonText}
          labelColor={theme.colors.label}
          monoFont={theme.fontFamily.mono}
        />
      ))}
    </View>
  );
}

QuickAmountSelectorComponent.displayName = 'QuickAmountSelector';

export const QuickAmountSelector = memo(QuickAmountSelectorComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.p2,
  },
  pill: {
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p2,
    borderRadius: theme.radii.full,
    borderWidth: 0.5,
    borderColor: theme.colors.separator,
    minWidth: 64,
    alignItems: 'center',
  },
}));
