// src/components/composites/PortfolioValueSummary.tsx
// Tier 1 Composite — Portfolio total value card with daily & total P&L

import React, { memo, useMemo, useCallback } from 'react';
import { View, Pressable } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text, GlassCard } from '../primitives';

export type PnlMode = 'daily' | 'total';

export interface PortfolioValueSummaryProps {
  totalValue: number;
  cashAvailable?: number;
  dailyPnl: number;
  totalPnl: number;
  dailyPnlPercent?: number;
  totalPnlPercent?: number;
  /** Active P&L display mode */
  pnlMode?: PnlMode;
  /** Callback when user taps to toggle P&L mode */
  onTogglePnlMode?: () => void;
  onPress?: () => void;
}

function PortfolioValueSummaryComponent({
  totalValue,
  cashAvailable,
  dailyPnl,
  totalPnl,
  dailyPnlPercent,
  totalPnlPercent,
  pnlMode = 'daily',
  onTogglePnlMode,
  onPress,
}: PortfolioValueSummaryProps): React.JSX.Element {
  useUnistyles();

  const formattedValue = useMemo(
    () =>
      totalValue.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }),
    [totalValue],
  );

  const formattedCash = useMemo(
    () =>
      cashAvailable?.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }),
    [cashAvailable],
  );

  const dailyFormatted = useMemo(() => {
    const sign = dailyPnl >= 0 ? '+' : '−';
    const val = `${sign}€${Math.abs(dailyPnl).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    const pct =
      dailyPnlPercent != null
        ? ` (${dailyPnl >= 0 ? '+' : '−'}${Math.abs(dailyPnlPercent).toFixed(2)}%)`
        : '';
    return { text: val + pct, isGain: dailyPnl >= 0 };
  }, [dailyPnl, dailyPnlPercent]);

  const totalFormatted = useMemo(() => {
    const sign = totalPnl >= 0 ? '+' : '−';
    const val = `${sign}€${Math.abs(totalPnl).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    const pct =
      totalPnlPercent != null
        ? ` (${totalPnl >= 0 ? '+' : '−'}${Math.abs(totalPnlPercent).toFixed(1)}%)`
        : '';
    return { text: val + pct, isGain: totalPnl >= 0 };
  }, [totalPnl, totalPnlPercent]);

  const handlePress = useCallback(() => {
    onPress?.();
  }, [onPress]);

  const card = (
    <GlassCard variant="hero" style={styles.card}>
      <Text variant="subhead" style={styles.label}>
        Portfolio Value
      </Text>

      <Text variant="largeTitle" style={styles.totalValue}>
        €{formattedValue}
      </Text>

      {cashAvailable !== undefined && (
        <Text variant="caption1" style={styles.cashAvailable}>
          Cash Available: €{formattedCash}
        </Text>
      )}

      {/* P&L toggle */}
      {onTogglePnlMode && (
        <View style={styles.pnlToggle}>
          <Pressable
            onPress={onTogglePnlMode}
            style={[styles.togglePill, pnlMode === 'daily' && styles.togglePillActive]}
            accessibilityLabel="Show daily P&L"
            accessibilityRole="tab"
            accessibilityState={{ selected: pnlMode === 'daily' }}
          >
            <Text
              variant="caption2"
              style={pnlMode === 'daily' ? styles.toggleTextActive : styles.toggleText}
            >
              Today
            </Text>
          </Pressable>
          <Pressable
            onPress={onTogglePnlMode}
            style={[styles.togglePill, pnlMode === 'total' && styles.togglePillActive]}
            accessibilityLabel="Show total P&L"
            accessibilityRole="tab"
            accessibilityState={{ selected: pnlMode === 'total' }}
          >
            <Text
              variant="caption2"
              style={pnlMode === 'total' ? styles.toggleTextActive : styles.toggleText}
            >
              All Time
            </Text>
          </Pressable>
        </View>
      )}

      {/* P&L display — shows active mode prominently, secondary dimmed */}
      <View style={styles.pnlRow}>
        <View style={[styles.pnlCol, pnlMode !== 'daily' && styles.pnlColDimmed]}>
          <Text variant="caption1" style={styles.pnlLabel}>
            Daily P&L
          </Text>
          <Text
            variant={pnlMode === 'daily' ? 'headline' : 'subhead'}
            style={dailyFormatted.isGain ? styles.pnlGain : styles.pnlLoss}
          >
            {dailyFormatted.text}
          </Text>
        </View>

        <View style={styles.divider} />

        <View style={[styles.pnlCol, pnlMode !== 'total' && styles.pnlColDimmed]}>
          <Text variant="caption1" style={styles.pnlLabel}>
            Total P&L
          </Text>
          <Text
            variant={pnlMode === 'total' ? 'headline' : 'subhead'}
            style={totalFormatted.isGain ? styles.pnlGain : styles.pnlLoss}
          >
            {totalFormatted.text}
          </Text>
        </View>
      </View>
    </GlassCard>
  );

  if (onPress) {
    return (
      <Pressable
        onPress={handlePress}
        accessibilityLabel={`Portfolio value €${formattedValue}`}
        accessibilityRole="button"
      >
        {card}
      </Pressable>
    );
  }

  return card;
}

PortfolioValueSummaryComponent.displayName = 'PortfolioValueSummary';

export const PortfolioValueSummary = memo(PortfolioValueSummaryComponent);

const styles = StyleSheet.create((theme) => ({
  card: {
    gap: theme.spacing.p3,
  },
  label: {
    color: theme.colors.secondaryLabel,
  },
  totalValue: {
    color: theme.colors.label,
    fontFamily: theme.fontFamily.mono,
  },
  cashAvailable: {
    color: theme.colors.secondaryLabel,
    fontFamily: theme.fontFamily.mono,
  },
  pnlToggle: {
    flexDirection: 'row',
    alignSelf: 'center',
    backgroundColor: theme.colors.tertiaryBackground,
    borderRadius: theme.radii.full,
    padding: theme.spacing.p0_5,
    gap: theme.spacing.p0_5,
  },
  togglePill: {
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p1,
    borderRadius: theme.radii.full,
  },
  togglePillActive: {
    backgroundColor: theme.colors.accentTint,
  },
  toggleText: {
    color: theme.colors.tertiaryLabel,
    fontFamily: theme.fontFamily.medium,
  },
  toggleTextActive: {
    color: theme.colors.accent,
    fontFamily: theme.fontFamily.semiBold,
  },
  pnlRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: theme.spacing.p3,
  },
  pnlCol: {
    flex: 1,
    alignItems: 'center',
    gap: theme.spacing.p1,
  },
  pnlColDimmed: {
    opacity: 0.5,
  },
  pnlLabel: {
    color: theme.colors.secondaryLabel,
  },
  pnlGain: {
    color: theme.colors.gain,
    ...theme.typography.headlineSemiBold,
    fontFamily: theme.fontFamily.mono,
  },
  pnlLoss: {
    color: theme.colors.loss,
    ...theme.typography.headlineSemiBold,
    fontFamily: theme.fontFamily.mono,
  },
  divider: {
    width: 1,
    backgroundColor: theme.colors.separator,
  },
}));
