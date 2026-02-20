// src/components/composites/AssetWeightListItem.tsx
// Tier 1 Composite - Asset row with weight bar visualization

import React, { memo, useCallback } from 'react';
import { View, Pressable } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text } from '../primitives';
import type { AssetWeight } from './PortfolioCard';

// ── Types ────────────────────────────────────────────────────────────

export interface AssetWeightListItemProps {
  asset: AssetWeight;
  onPress?: (symbol: string) => void;
}

// ── Component ────────────────────────────────────────────────────────

function AssetWeightListItemComponent({
  asset,
  onPress,
}: AssetWeightListItemProps): React.JSX.Element {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { theme } = useUnistyles();

  const handlePress = useCallback(() => {
    onPress?.(asset.symbol);
  }, [onPress, asset.symbol]);

  const content = (
    <View style={styles.row}>
      {/* Left: symbol + name */}
      <View style={styles.left}>
        <Text variant="headline" style={styles.symbol}>
          {asset.symbol}
        </Text>
        <Text variant="caption1" style={styles.name} numberOfLines={1}>
          {asset.name}
        </Text>
      </View>

      {/* Center: weight bar */}
      <View style={styles.center}>
        <View style={styles.barTrack}>
          <View style={[styles.barFill, { width: `${Math.min(asset.weight, 100)}%` }]} />
        </View>
      </View>

      {/* Right: weight % + price */}
      <View style={styles.right}>
        <Text variant="body" style={styles.weightText}>
          {asset.weight.toFixed(1)}%
        </Text>
        <Text variant="caption2" style={styles.priceText}>
          €{asset.currentPrice.toFixed(2)}
        </Text>
      </View>
    </View>
  );

  if (onPress) {
    return (
      <Pressable
        onPress={handlePress}
        accessibilityLabel={`View ${asset.symbol} — ${asset.name}`}
        accessibilityRole="button"
      >
        {content}
      </Pressable>
    );
  }

  return content;
}

AssetWeightListItemComponent.displayName = 'AssetWeightListItem';

export const AssetWeightListItem = memo(AssetWeightListItemComponent);
export default AssetWeightListItem;

// ── Styles ───────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.p3,
    gap: theme.spacing.p3,
  },
  left: {
    width: 90,
    gap: theme.spacing.p0_5,
  },
  symbol: {
    ...theme.typography.headlineBold,
    color: theme.colors.label,
  },
  name: {
    color: theme.colors.secondaryLabel,
  },
  center: {
    flex: 1,
  },
  barTrack: {
    height: 6,
    backgroundColor: theme.colors.tertiaryBackground,
    borderRadius: theme.radii.full,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    backgroundColor: theme.colors.accent,
    borderRadius: theme.radii.full,
  },
  right: {
    width: 70,
    alignItems: 'flex-end',
    gap: theme.spacing.p0_5,
  },
  weightText: {
    ...theme.typography.bodySemiBold,
    color: theme.colors.label,
  },
  priceText: {
    color: theme.colors.tertiaryLabel,
  },
}));
