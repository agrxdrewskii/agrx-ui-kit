// src/components/composites/MarketStateIndicator.tsx
// Tier 1 Composite - Shows market state with visual feedback (glowing border/background)

import { memo, useMemo } from 'react';
import { View } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { useUnistyles } from 'react-native-unistyles';
import { Text } from '../primitives';
import { useColorPalette } from '../../hooks/useColorPalette';

export interface MarketStateIndicatorProps {
  value?: number; // Portfolio change value
  previousValue?: number; // For comparison
  size?: 'sm' | 'md' | 'lg';
  style?: ViewStyle;
  showTrend?: boolean; // Show up/down arrow
}

function MarketStateIndicatorComponent({
  value = 0,
  previousValue,
  size = 'sm',
  style,
  showTrend = true,
}: MarketStateIndicatorProps): React.JSX.Element | null {
  const { theme } = useUnistyles();
  const _colors = useColorPalette();
  const isPositive = value >= 0;
  const isTrendingUp = previousValue !== undefined ? value > previousValue : null;

  return useMemo(() => {
    if (value === 0 || value === undefined) {
      return null; // No state to show
    }

    // Format value as percentage
    const displayValue = Math.abs(value).toFixed(2);
    const sign = isPositive ? '+' : '';
    const trendColor = isTrendingUp === true ? theme.colors.gain : isTrendingUp === false ? theme.colors.loss : theme.colors.secondaryLabel;

    return (
      <View style={[styles.container(size), { borderColor: isPositive ? theme.colors.gain : theme.colors.loss }, style]}>
        {/* Trend indicator */}
        {showTrend && isTrendingUp !== null && (
          <View style={styles.trendContainer}>
            <Text
              variant="caption1"
              style={{ ...styles.trendIcon, color: trendColor }}
            >
              {isTrendingUp ? '▲' : '▼'}
            </Text>
          </View>
        )}

        {/* Value */}
        <Text
          variant={size === 'lg' ? 'title3' : 'caption1'}
          style={{
            ...styles.value,
            color: isPositive ? theme.colors.gain : theme.colors.loss,
          }}
        >
          {sign}{displayValue}%
        </Text>

        {/* Glow effect */}
        {(isPositive || !isPositive) && (
          <View
            style={[
              styles.glow(size),
              { backgroundColor: isPositive ? theme.colors.gain : theme.colors.loss },
            ]}
          />
        )}
      </View>
    );
  }, [value, isTrendingUp, isPositive, size, showTrend, style, theme]);
}

MarketStateIndicatorComponent.displayName = 'MarketStateIndicator';
export const MarketStateIndicator = memo(MarketStateIndicatorComponent);

const styles = StyleSheet.create((theme) => ({
  container: (size: 'sm' | 'md' | 'lg') => ({
    ...(size === 'sm' && {
      paddingHorizontal: theme.spacing.p2,
      paddingVertical: theme.spacing.p1,
      borderRadius: theme.radii.sm,
    }),
    ...(size === 'md' && {
      paddingHorizontal: theme.spacing.p3,
      paddingVertical: theme.spacing.p2,
      borderRadius: theme.radii.md,
    }),
    ...(size === 'lg' && {
      paddingHorizontal: theme.spacing.p3,
      paddingVertical: theme.spacing.p2,
      borderRadius: theme.radii.lg,
    }),
    backgroundColor: theme.colors.secondaryBackground,
    borderWidth: 0.5,
  }),
  trendContainer: {
    marginRight: theme.spacing.p1,
  },
  trendIcon: {
    color: theme.colors.secondaryLabel,
  },
  value: {
    ...theme.typography.footnoteBold,
  },
  glow: (size: 'sm' | 'md' | 'lg') => ({
    ...(size === 'sm' && {
      width: 40,
      height: 40,
      borderRadius: theme.radii.full,
      position: 'absolute',
      top: -5,
      left: -5,
    }),
    ...(size === 'md' && {
      width: 48,
      height: 48,
      borderRadius: theme.radii.full,
      position: 'absolute',
      top: -8,
      left: -8,
    }),
    ...(size === 'lg' && {
      width: 56,
      height: 56,
      borderRadius: theme.radii.full,
      position: 'absolute',
      top: -10,
      left: -10,
    }),
    opacity: 0.15,
  }),
}));
