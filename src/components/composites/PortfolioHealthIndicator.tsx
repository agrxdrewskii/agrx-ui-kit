// src/components/composites/PortfolioHealthIndicator.tsx
// Tier 1 Composite — Portfolio health summary with diversification score

import React, { memo, useMemo } from 'react';
import { View } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard, Badge } from '../primitives';

// ── Types ───────────────────────────────────────────────────────────────────

export interface PortfolioHealthIndicatorProps {
  diversificationScore: number;
  riskLevel: 'low' | 'medium' | 'high';
  topHoldingPercent: number;
  assetClasses: number;
  style?: ViewStyle;
}

// ── Component ───────────────────────────────────────────────────────────────

function PortfolioHealthIndicatorComponent({
  diversificationScore,
  riskLevel,
  topHoldingPercent,
  assetClasses,
  style,
}: PortfolioHealthIndicatorProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const scoreColor = useMemo(() => {
    if (diversificationScore > 70) return theme.colors.gain;
    if (diversificationScore >= 40) return theme.colors.warn;
    return theme.colors.loss;
  }, [diversificationScore, theme]);

  const scoreTrackColor = useMemo(() => {
    if (diversificationScore > 70) return theme.colors.gainMuted;
    if (diversificationScore >= 40) return theme.colors.warnMuted;
    return theme.colors.lossMuted;
  }, [diversificationScore, theme]);

  const riskBadgeVariant = useMemo(() => {
    if (riskLevel === 'low') return 'gain' as const;
    if (riskLevel === 'medium') return 'warn' as const;
    return 'loss' as const;
  }, [riskLevel]);

  const needsDiversification = diversificationScore < 50;

  return (
    <GlassCard style={style}>
      <View style={styles.inner}>
        {/* Header */}
        <View style={styles.headerRow}>
          <Ionicons name="heart-outline" size={22} color={theme.colors.accent} />
          <Text variant="title3" style={styles.headerText}>
            Portfolio Health
          </Text>
        </View>

        {/* Score section */}
        <View style={styles.scoreSection}>
          <Text variant="title1" style={{ color: scoreColor }}>
            {diversificationScore}
          </Text>
          <Text variant="caption1" style={styles.scoreLabel}>
            Diversification Score
          </Text>

          {/* Progress bar */}
          <View style={[styles.progressBarBg, { backgroundColor: scoreTrackColor }]}>
            <View
              style={[
                styles.progressBarFill,
                {
                  width: `${Math.min(diversificationScore, 100)}%`,
                  backgroundColor: scoreColor,
                },
              ]}
            />
          </View>
        </View>

        {/* Risk level */}
        <View style={styles.riskRow}>
          <Text variant="headline" style={styles.riskLabel}>
            Risk Level
          </Text>
          <Badge variant={riskBadgeVariant}>
            {riskLevel.charAt(0).toUpperCase() + riskLevel.slice(1)}
          </Badge>
        </View>

        {/* Metrics row */}
        <View style={styles.metricsRow}>
          <View style={styles.metricItem}>
            <Text variant="caption1" style={styles.metricLabel}>
              Top Holding
            </Text>
            <Text variant="headline" style={styles.metricValue}>
              {topHoldingPercent}%
            </Text>
          </View>
          <View style={styles.metricDivider} />
          <View style={styles.metricItem}>
            <Text variant="caption1" style={styles.metricLabel}>
              Asset Classes
            </Text>
            <Text variant="headline" style={styles.metricValue}>
              {assetClasses}
            </Text>
          </View>
        </View>

        {/* Recommendation */}
        {needsDiversification && (
          <View style={styles.recommendationRow}>
            <Ionicons name="bulb-outline" size={16} color={theme.colors.warn} />
            <Text variant="caption1" style={styles.recommendationText}>
              Consider diversifying across more asset classes
            </Text>
          </View>
        )}
      </View>
    </GlassCard>
  );
}

PortfolioHealthIndicatorComponent.displayName = 'PortfolioHealthIndicator';

export const PortfolioHealthIndicator = memo(PortfolioHealthIndicatorComponent);

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  inner: {
    gap: theme.spacing.p4,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  headerText: {
    color: theme.colors.label,
  },
  scoreSection: {
    alignItems: 'center',
    gap: theme.spacing.p2,
    paddingVertical: theme.spacing.p3,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.separator,
  },
  scoreLabel: {
    color: theme.colors.secondaryLabel,
  },
  progressBarBg: {
    width: '100%',
    height: 8,
    backgroundColor: theme.colors.separator,
    borderRadius: theme.radii.full,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: theme.radii.full,
  },
  riskRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: theme.spacing.p3,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.separator,
  },
  riskLabel: {
    color: theme.colors.label,
  },
  metricsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingTop: theme.spacing.p3,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.separator,
  },
  metricItem: {
    alignItems: 'center',
    gap: theme.spacing.p1,
  },
  metricLabel: {
    color: theme.colors.secondaryLabel,
  },
  metricValue: {
    color: theme.colors.label,
  },
  metricDivider: {
    width: 1,
    height: 32,
    backgroundColor: theme.colors.separator,
  },
  recommendationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
    paddingTop: theme.spacing.p3,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.separator,
  },
  recommendationText: {
    flex: 1,
    color: theme.colors.warn,
  },
}));
