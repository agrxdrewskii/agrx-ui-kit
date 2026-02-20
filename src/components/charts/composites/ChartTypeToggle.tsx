// src/components/charts/composites/ChartTypeToggle.tsx
// Segmented pill control for chart type selection (Line / Candle / Area).
// Animated sliding active indicator via Reanimated.

import React, { memo, useMemo } from 'react';
import { Pressable, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { Text } from '../../primitives/Text';
import { timing } from '../../../theme/tokens/animations';

export type ChartType = 'line' | 'candle' | 'area';

export interface ChartTypeToggleProps {
  options?: ChartType[];
  selected: ChartType;
  onChange: (type: ChartType) => void;
}

const LABELS: Record<ChartType, string> = {
  line: 'Line',
  candle: 'Candle',
  area: 'Area',
};

function ChartTypeToggleComponent({
  options = ['line', 'candle'],
  selected,
  onChange,
}: ChartTypeToggleProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const selectedIndex = useMemo(
    () => Math.max(0, options.indexOf(selected)),
    [options, selected],
  );

  // Animated sliding indicator
  const activeIndex = useSharedValue(selectedIndex);

  React.useEffect(() => {
    activeIndex.value = withTiming(selectedIndex, timing.fast);
  }, [selectedIndex, activeIndex]);

  const indicatorStyle = useAnimatedStyle(() => ({
    left: `${(activeIndex.value / options.length) * 100}%` as unknown as number,
    width: `${100 / options.length}%` as unknown as number,
  }));

  return (
    <View
      style={styles.container}
      accessibilityRole="tablist"
      accessibilityLabel="Chart type selector"
    >
      {/* Sliding active indicator */}
      <Animated.View
        style={[styles.indicator, { backgroundColor: theme.colors.accentTint }, indicatorStyle]}
      />

      {/* Option buttons */}
      {options.map((type) => {
        const isActive = type === selected;
        return (
          <Pressable
            key={type}
            style={styles.option}
            onPress={() => onChange(type)}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
            accessibilityLabel={`${LABELS[type]} chart`}
          >
            <Text
              variant="caption1"
              style={{
                color: isActive ? theme.colors.accent : theme.colors.tertiaryLabel,
                fontFamily: theme.fontFamily.medium,
              }}
            >
              {LABELS[type]}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

ChartTypeToggleComponent.displayName = 'ChartTypeToggle';

export const ChartTypeToggle = memo(ChartTypeToggleComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    flexDirection: 'row',
    backgroundColor: theme.colors.tertiaryBackground,
    borderRadius: theme.radii.sm,
    padding: theme.spacing.p0_5,
    height: 36,
    position: 'relative',
  },
  indicator: {
    position: 'absolute',
    top: 2,
    bottom: 2,
    borderRadius: theme.radii.sm - 1,
  },
  option: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
}));
