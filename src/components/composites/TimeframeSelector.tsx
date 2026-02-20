// src/components/composites/TimeframeSelector.tsx
// Tier 1 Composite — Timeframe selector pill group for charts

import React, { memo, useCallback } from 'react';
import { View, Pressable } from 'react-native';
import Animated from 'react-native-reanimated';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text } from '../primitives';
import { usePress } from '../../hooks/usePress';

export type Timeframe = '1D' | '1W' | '1M' | '1Y' | 'All';

export interface TimeframeSelectorProps {
  selected: Timeframe;
  onTimeframeChange: (timeframe: Timeframe) => void;
  available?: Timeframe[];
}

const DEFAULT_TIMEFRAMES: Timeframe[] = ['1D', '1W', '1M', '1Y', 'All'];

interface TimeframeButtonProps {
  timeframe: Timeframe;
  isSelected: boolean;
  onPress: () => void;
  accentColor: string;
  tertiaryBg: string;
  accentTextColor: string;
  labelColor: string;
}

const TimeframeButton = memo(function TimeframeButton({
  timeframe,
  isSelected,
  onPress,
  accentColor,
  tertiaryBg,
  accentTextColor,
  labelColor,
}: TimeframeButtonProps) {
  const { animatedStyle, pressHandlers } = usePress('chip');
  return (
    <Animated.View style={[{ flex: 1 }, animatedStyle]}>
      <Pressable
        onPress={onPress}
        {...pressHandlers}
        style={[
          styles.button,
          { backgroundColor: isSelected ? accentColor : tertiaryBg },
        ]}
        accessibilityLabel={`Select ${timeframe} timeframe`}
        accessibilityRole="tab"
        accessibilityState={{ selected: isSelected }}
      >
        <Text
          variant={isSelected ? 'subheadSemiBold' : 'subhead'}
          style={{
            color: isSelected ? accentTextColor : labelColor,
          }}
        >
          {timeframe}
        </Text>
      </Pressable>
    </Animated.View>
  );
});

function TimeframeSelectorComponent({
  selected,
  onTimeframeChange,
  available = DEFAULT_TIMEFRAMES,
}: TimeframeSelectorProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const handlePress = useCallback(
    (timeframe: Timeframe) => {
      onTimeframeChange(timeframe);
    },
    [onTimeframeChange],
  );

  return (
    <View
      style={styles.container}
      accessibilityRole="tablist"
      accessibilityLabel="Chart timeframe selector"
    >
      {available.map((timeframe) => (
        <TimeframeButton
          key={timeframe}
          timeframe={timeframe}
          isSelected={timeframe === selected}
          onPress={() => handlePress(timeframe)}
          accentColor={theme.colors.accent}
          tertiaryBg={theme.colors.tertiaryBackground}
          accentTextColor={theme.colors.accentButtonText}
          labelColor={theme.colors.label}
        />
      ))}
    </View>
  );
}

TimeframeSelectorComponent.displayName = 'TimeframeSelector';

export const TimeframeSelector = memo(TimeframeSelectorComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    flexDirection: 'row',
    backgroundColor: theme.colors.secondaryBackground,
    borderRadius: theme.radii.md,
    padding: theme.spacing.p1,
    gap: theme.spacing.p1,
  },
  button: {
    paddingHorizontal: theme.spacing.p3,
    paddingVertical: theme.spacing.p2,
    borderRadius: theme.radii.sm,
    alignItems: 'center',
  },
}));
