// src/components/composites/DurationPicker.tsx
// Tier 1 Composite — Order duration picker (Day / GTC)

import React, { memo, useCallback } from 'react';
import { View, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text } from '../primitives';
import { usePress } from '../../hooks/usePress';
import { useModeStore } from '../../stores/useModeStore';

export type OrderDuration = 'day' | 'gtc';

export interface DurationPickerProps {
  selected: OrderDuration;
  onSelect: (duration: OrderDuration) => void;
  style?: ViewStyle;
}

const DURATIONS: { value: OrderDuration; simple: string; advanced: string }[] = [
  { value: 'day', simple: 'End of Day', advanced: 'Day' },
  { value: 'gtc', simple: 'Until Cancelled', advanced: 'GTC' },
];

interface DurationButtonProps {
  label: string;
  isSelected: boolean;
  onPress: () => void;
  accentColor: string;
  tertiaryBg: string;
  separatorColor: string;
  accentTextColor: string;
  labelColor: string;
}

const DurationButton = memo(function DurationButton({
  label,
  isSelected,
  onPress,
  accentColor,
  tertiaryBg,
  separatorColor,
  accentTextColor,
  labelColor,
}: DurationButtonProps) {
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
        accessibilityLabel={`Duration: ${label}`}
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

function DurationPickerComponent({
  selected,
  onSelect,
  style,
}: DurationPickerProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const mode = useModeStore((s) => s.mode);

  const handleSelect = useCallback(
    (duration: OrderDuration) => {
      onSelect(duration);
    },
    [onSelect],
  );

  return (
    <View
      style={[styles.container, style]}
      accessibilityRole="radiogroup"
      accessibilityLabel="Order duration"
    >
      {DURATIONS.map((item) => {
        const isSelected = selected === item.value;
        const label = mode === 'simple' ? item.simple : item.advanced;

        return (
          <DurationButton
            key={item.value}
            label={label}
            isSelected={isSelected}
            onPress={() => handleSelect(item.value)}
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

DurationPickerComponent.displayName = 'DurationPicker';

export const DurationPicker = memo(DurationPickerComponent);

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
