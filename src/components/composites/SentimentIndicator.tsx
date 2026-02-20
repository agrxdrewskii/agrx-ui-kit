// src/components/composites/SentimentIndicator.tsx
// Tier 1 Composite — Buy/sell sentiment bar for asset detail pages

import React, { memo, useMemo } from 'react';
import { View } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text, GlassCard } from '../primitives';

// ── Types ───────────────────────────────────────────────────────────────────

export interface SentimentIndicatorProps {
  buyPercent: number;
  symbol?: string;
  style?: ViewStyle;
}

// ── Component ───────────────────────────────────────────────────────────────

function SentimentIndicatorComponent({
  buyPercent,
  symbol,
  style,
}: SentimentIndicatorProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const sellPercent = useMemo(() => Math.max(0, 100 - buyPercent), [buyPercent]);
  const buyWidth = useMemo(() => `${Math.min(100, Math.max(0, buyPercent))}%` as const, [buyPercent]);
  const sellWidth = useMemo(() => `${sellPercent}%` as const, [sellPercent]);

  return (
    <View
      accessibilityLabel={`Community sentiment: ${buyPercent}% buy, ${sellPercent}% sell${symbol ? ` for ${symbol}` : ''}`}
      accessibilityRole="summary"
    >
      <GlassCard style={[styles.card, style]}>
        {/* Header */}
        <Text variant="headline" style={styles.header}>
          Community Sentiment
        </Text>

        {/* Sentiment bar */}
        <View style={styles.bar}>
          <View style={[styles.buySegment, { width: buyWidth, backgroundColor: theme.colors.gain }]} />
          <View style={[styles.sellSegment, { width: sellWidth, backgroundColor: theme.colors.loss }]} />
        </View>

        {/* Labels */}
        <View style={styles.labels}>
          <Text variant="footnote" style={styles.buyLabel}>
            {buyPercent}% Buy
          </Text>
          <Text variant="footnote" style={styles.sellLabel}>
            {sellPercent}% Sell
          </Text>
        </View>
      </GlassCard>
    </View>
  );
}

SentimentIndicatorComponent.displayName = 'SentimentIndicator';

export const SentimentIndicator = memo(SentimentIndicatorComponent);

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  card: {
    gap: theme.spacing.p3,
  },
  header: {
    color: theme.colors.label,
  },
  bar: {
    flexDirection: 'row',
    height: 8,
    borderRadius: theme.radii.sm,
    overflow: 'hidden',
  },
  buySegment: {
    height: '100%',
    borderTopLeftRadius: theme.radii.sm,
    borderBottomLeftRadius: theme.radii.sm,
  },
  sellSegment: {
    height: '100%',
    borderTopRightRadius: theme.radii.sm,
    borderBottomRightRadius: theme.radii.sm,
  },
  labels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  buyLabel: {
    color: theme.colors.gain,
    fontFamily: theme.fontFamily.medium,
  },
  sellLabel: {
    color: theme.colors.loss,
    fontFamily: theme.fontFamily.medium,
  },
}));
