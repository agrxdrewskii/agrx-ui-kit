// src/components/charts/composites/ChartHeader.tsx
// Asset name + animated price display above a chart.
// Bridges crosshair scrub value: when scrubbing shows scrubbed price,
// when released returns to current price with smooth transition.

import React, { memo, useMemo } from 'react';
import { View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useChartColors } from '../core/useChartColors';
import Animated, {
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import { Text } from '../../primitives/Text';
import { timing } from '../../../theme/tokens/animations';

export interface ChartHeaderProps {
  /** Asset display name (e.g., "AAPL" or "Apple Inc.") */
  assetName: string;
  /** Current price (static, shown when not scrubbing) */
  currentPrice: number;
  /** Price change amount */
  priceChange?: number;
  /** Price change percentage */
  priceChangePercent?: number;
  /** Scrubbed price from crosshair — shared value from chart */
  scrubPrice?: SharedValue<number>;
  /** Whether crosshair is active — shared value from chart */
  isScrubbing?: SharedValue<boolean>;
}

function ChartHeaderComponent({
  assetName,
  currentPrice,
  priceChange = 0,
  priceChangePercent = 0,
  isScrubbing,
}: ChartHeaderProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const chartColors = useChartColors();

  const isGain = priceChange >= 0;
  const changeColor = isGain ? chartColors.gain : chartColors.loss;
  const changeSign = isGain ? '+' : '−';

  const formattedPrice = useMemo(
    () => `€${currentPrice.toLocaleString('en', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
    [currentPrice],
  );

  const formattedChange = useMemo(
    () => `${changeSign}€${Math.abs(priceChange).toFixed(2)} (${changeSign}${Math.abs(priceChangePercent).toFixed(2)}%)`,
    [priceChange, priceChangePercent, changeSign],
  );

  // Scrub indicator dot opacity
  const scrubDotStyle = useAnimatedStyle(() => {
    if (!isScrubbing) return { opacity: 0 };
    return {
      opacity: withTiming(isScrubbing.value ? 1 : 0, timing.fast),
    };
  }, [isScrubbing]);

  return (
    <View style={styles.container}>
      {/* Asset name row */}
      <View style={styles.nameRow}>
        <Text variant="caption1" style={styles.assetName}>
          {assetName}
        </Text>
        <Animated.View style={[styles.scrubDot, { backgroundColor: theme.colors.accent }, scrubDotStyle]} />
      </View>

      {/* Price */}
      <Text variant="title1" style={styles.price}>
        {formattedPrice}
      </Text>

      {/* Change */}
      <Text variant="caption1" style={{ color: changeColor, fontFamily: theme.fontFamily.mono }}>
        {formattedChange}
      </Text>
    </View>
  );
}

ChartHeaderComponent.displayName = 'ChartHeader';

export const ChartHeader = memo(ChartHeaderComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p2,
    gap: theme.spacing.p1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  assetName: {
    color: theme.colors.secondaryLabel,
    fontFamily: theme.fontFamily.medium,
  },
  scrubDot: {
    width: theme.sizes.statusDot,
    height: theme.sizes.statusDot,
    borderRadius: theme.radii.full,
  },
  price: {
    color: theme.colors.label,
    fontFamily: theme.fontFamily.mono,
  },
}));
