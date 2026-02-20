// src/components/composites/OrderTypeSelector.tsx
// Tier 1 Composite — Order type selector (Market, Limit, Stop-Loss)

import React, { memo, useCallback } from 'react';
import { View, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text } from '../primitives';
import { usePress } from '../../hooks/usePress';
import { useModeStore } from '../../stores/useModeStore';

export type OrderType = 'market' | 'limit' | 'stopLoss';

export interface OrderTypeSelectorProps {
  selected: OrderType;
  onSelect: (type: OrderType) => void;
  side: 'buy' | 'sell';
  style?: ViewStyle;
}

const ORDER_TYPES: {
  type: OrderType;
  simple: string;
  advanced: string;
}[] = [
  { type: 'market', simple: 'Buy Now', advanced: 'Market' },
  { type: 'limit', simple: 'Set Price', advanced: 'Limit' },
  { type: 'stopLoss', simple: 'Protect', advanced: 'Stop-Loss' },
];

interface OrderTypeButtonProps {
  label: string;
  isSelected: boolean;
  onPress: () => void;
  accentColor: string;
  tertiaryBg: string;
  separatorColor: string;
  accentTextColor: string;
  labelColor: string;
}

const OrderTypeButton = memo(function OrderTypeButton({
  label,
  isSelected,
  onPress,
  accentColor,
  tertiaryBg,
  separatorColor,
  accentTextColor,
  labelColor,
}: OrderTypeButtonProps) {
  const { animatedStyle, pressHandlers } = usePress('chip');
  return (
    <Animated.View style={[{ flex: 1 }, animatedStyle]}>
      <Pressable
        onPress={onPress}
        {...pressHandlers}
        style={[
          styles.button,
          {
            backgroundColor: isSelected ? accentColor : tertiaryBg,
            borderColor: isSelected ? accentColor : separatorColor,
          },
        ]}
        accessibilityLabel={`${label} order type`}
        accessibilityRole="radio"
        accessibilityState={{ selected: isSelected }}
      >
        <Text
          variant={isSelected ? 'subheadSemiBold' : 'subhead'}
          style={{
            color: isSelected ? accentTextColor : labelColor,
          }}
        >
          {label}
        </Text>
      </Pressable>
    </Animated.View>
  );
});

function OrderTypeSelectorComponent({
  selected,
  onSelect,
  side,
  style,
}: OrderTypeSelectorProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const mode = useModeStore((s) => s.mode);

  const handleSelect = useCallback(
    (type: OrderType) => {
      onSelect(type);
    },
    [onSelect],
  );

  return (
    <View
      style={[styles.container, style]}
      accessibilityRole="radiogroup"
      accessibilityLabel="Order type selector"
    >
      {ORDER_TYPES.map((item) => {
        const isSelected = selected === item.type;
        const label = mode === 'simple'
          ? (side === 'sell' && item.type === 'market' ? 'Sell Now' : item.simple)
          : item.advanced;

        return (
          <OrderTypeButton
            key={item.type}
            label={label}
            isSelected={isSelected}
            onPress={() => handleSelect(item.type)}
            accentColor={theme.colors.accent}
            tertiaryBg={theme.colors.tertiaryBackground}
            separatorColor={theme.colors.separator}
            accentTextColor={theme.colors.accentButtonText}
            labelColor={theme.colors.label}
          />
        );
      })}
    </View>
  );
}

OrderTypeSelectorComponent.displayName = 'OrderTypeSelector';

export const OrderTypeSelector = memo(OrderTypeSelectorComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    flexDirection: 'row',
    gap: theme.spacing.p2,
  },
  button: {
    paddingVertical: theme.spacing.p3,
    borderRadius: theme.radii.md,
    borderWidth: 0.5,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 44,
  },
}));
