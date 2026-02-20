// src/components/composites/AnalystRatingMeter.tsx
// Tier 1 Composite — Visual analyst consensus gauge with distribution bar

import React, { memo, useMemo } from 'react';
import { View } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text } from '../primitives';
import { GlassCard } from '../primitives/GlassCard';

// ── Types ────────────────────────────────────────────────────────
export type RatingConsensus = 'strong_buy' | 'buy' | 'hold' | 'sell' | 'strong_sell';

export interface AnalystRating {
  consensus: RatingConsensus;
  analystCount: number;
  targetPriceHigh: number;
  targetPriceLow: number;
  targetPriceMedian: number;
  distribution: {
    strongBuy: number;
    buy: number;
    hold: number;
    sell: number;
    strongSell: number;
  };
}

export interface AnalystRatingMeterProps {
  rating: AnalystRating;
  symbol?: string;
  style?: ViewStyle;
}

// ── Helpers ──────────────────────────────────────────────────────
const CONSENSUS_LABELS: Record<RatingConsensus, string> = {
  strong_buy: 'Strong Buy',
  buy: 'Buy',
  hold: 'Hold',
  sell: 'Sell',
  strong_sell: 'Strong Sell',
};

const getConsensusColorKey = (consensus: RatingConsensus): 'lime' | 'gain' | 'amberBright' | 'loss' | 'pink' => {
  switch (consensus) {
    case 'strong_buy':
      return 'lime';
    case 'buy':
      return 'gain';
    case 'hold':
      return 'amberBright';
    case 'sell':
      return 'loss';
    case 'strong_sell':
      return 'pink';
  }
};

// ── Component ────────────────────────────────────────────────────
function AnalystRatingMeterComponent({ rating, symbol, style }: AnalystRatingMeterProps) {
  const { theme } = useUnistyles();

  const total = useMemo(
    () =>
      rating.distribution.strongBuy +
      rating.distribution.buy +
      rating.distribution.hold +
      rating.distribution.sell +
      rating.distribution.strongSell,
    [rating.distribution],
  );

  const segments = useMemo(() => {
    if (total === 0) return [];
    const d = rating.distribution;
    return [
      { key: 'strongBuy', count: d.strongBuy, color: theme.colors.lime },
      { key: 'buy', count: d.buy, color: theme.colors.gain },
      { key: 'hold', count: d.hold, color: theme.colors.amberBright },
      { key: 'sell', count: d.sell, color: theme.colors.loss },
      { key: 'strongSell', count: d.strongSell, color: theme.colors.pink },
    ];
  }, [rating.distribution, total, theme.colors]);

  const consensusColor = theme.colors[getConsensusColorKey(rating.consensus)];

  return (
    <GlassCard style={style}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text variant="headline" style={styles.headerLabel}>
            Analyst Ratings
          </Text>
          {symbol && (
            <Text variant="caption1" style={styles.symbolLabel}>
              {symbol}
            </Text>
          )}
        </View>

        {/* Consensus label */}
        <Text variant="title1" style={{ color: consensusColor }}>
          {CONSENSUS_LABELS[rating.consensus]}
        </Text>

        {/* Distribution bar */}
        <View style={styles.barContainer}>
          {segments.map((seg) =>
            seg.count > 0 ? (
              <View
                key={seg.key}
                style={{
                  flex: seg.count,
                  height: 10,
                  backgroundColor: seg.color,
                }}
              />
            ) : null,
          )}
        </View>

        {/* Distribution counts */}
        <View style={styles.countsRow}>
          <Text variant="caption2" style={styles.countLabel}>
            {rating.distribution.strongBuy} SB
          </Text>
          <Text variant="caption2" style={styles.countLabel}>
            {rating.distribution.buy} B
          </Text>
          <Text variant="caption2" style={styles.countLabel}>
            {rating.distribution.hold} H
          </Text>
          <Text variant="caption2" style={styles.countLabel}>
            {rating.distribution.sell} S
          </Text>
          <Text variant="caption2" style={styles.countLabel}>
            {rating.distribution.strongSell} SS
          </Text>
        </View>

        {/* Target prices */}
        <View style={styles.targetRow}>
          <View style={styles.targetCell}>
            <Text variant="caption1" style={styles.targetLabel}>Low</Text>
            <Text variant="body" style={styles.targetValue}>
              €{rating.targetPriceLow.toFixed(2)}
            </Text>
          </View>
          <View style={styles.targetCellHighlight}>
            <Text variant="caption1" style={styles.targetLabel}>Median</Text>
            <Text variant="title3" style={styles.medianValue}>
              €{rating.targetPriceMedian.toFixed(2)}
            </Text>
          </View>
          <View style={styles.targetCell}>
            <Text variant="caption1" style={styles.targetLabel}>High</Text>
            <Text variant="body" style={styles.targetValue}>
              €{rating.targetPriceHigh.toFixed(2)}
            </Text>
          </View>
        </View>

        {/* Analyst count */}
        <Text variant="caption1" style={styles.analystCount}>
          Based on {rating.analystCount} analysts
        </Text>
      </View>
    </GlassCard>
  );
}

AnalystRatingMeterComponent.displayName = 'AnalystRatingMeter';

export const AnalystRatingMeter = memo(AnalystRatingMeterComponent);
export default AnalystRatingMeter;

// ── Styles ───────────────────────────────────────────────────────
const styles = StyleSheet.create((theme) => ({
  container: {
    gap: theme.spacing.p3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerLabel: {
    color: theme.colors.label,
  },
  symbolLabel: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.secondaryLabel,
  },
  barContainer: {
    flexDirection: 'row',
    borderRadius: theme.radii.sm,
    overflow: 'hidden',
  },
  countsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  countLabel: {
    color: theme.colors.tertiaryLabel,
  },
  targetRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: theme.spacing.p2,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.separator,
  },
  targetCell: {
    alignItems: 'center',
    gap: theme.spacing.p1,
  },
  targetCellHighlight: {
    alignItems: 'center',
    gap: theme.spacing.p1,
    backgroundColor: theme.colors.tertiaryBackground,
    paddingHorizontal: theme.spacing.p3,
    paddingVertical: theme.spacing.p2,
    borderRadius: theme.radii.sm,
  },
  targetLabel: {
    color: theme.colors.tertiaryLabel,
  },
  targetValue: {
    color: theme.colors.label,
    fontFamily: theme.fontFamily.mono,
  },
  medianValue: {
    color: theme.colors.accent,
    ...theme.typography.title3Bold,
    fontFamily: theme.fontFamily.mono,
  },
  analystCount: {
    color: theme.colors.secondaryLabel,
    textAlign: 'center',
  },
}));
