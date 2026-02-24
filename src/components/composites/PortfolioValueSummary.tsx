// src/components/composites/PortfolioValueSummary.tsx
// Tier 1 Composite — Portfolio total value card with daily & total P&L

import React, { memo, useMemo, useCallback } from 'react';
import { View, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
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
  pnlMode?: PnlMode;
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
  const { theme } = useUnistyles();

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
        ? `  ${dailyPnl >= 0 ? '+' : '−'}${Math.abs(dailyPnlPercent).toFixed(2)}%`
        : '';
    return { text: val, pct, isGain: dailyPnl >= 0 };
  }, [dailyPnl, dailyPnlPercent]);

  const totalFormatted = useMemo(() => {
    const sign = totalPnl >= 0 ? '+' : '−';
    const val = `${sign}€${Math.abs(totalPnl).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    const pct =
      totalPnlPercent != null
        ? `  ${totalPnl >= 0 ? '+' : '−'}${Math.abs(totalPnlPercent).toFixed(1)}%`
        : '';
    return { text: val, pct, isGain: totalPnl >= 0 };
  }, [totalPnl, totalPnlPercent]);

  const handlePress = useCallback(() => {
    onPress?.();
  }, [onPress]);

  const activeDaily = pnlMode === 'daily';
  const activePnl = activeDaily ? dailyFormatted : totalFormatted;

  const card = (
    <GlassCard variant="hero" style={styles.card}>
      {/* Label */}
      <Text variant="subhead" style={styles.label}>Portfolio Value</Text>

      {/* Big value */}
      <Text variant="largeTitle" style={styles.totalValue}>
        €{formattedValue}
      </Text>

      {/* Cash row */}
      {cashAvailable !== undefined && (
        <View style={styles.cashRow}>
          <Ionicons name="wallet-outline" size={13} color={theme.colors.tertiaryLabel} />
          <Text variant="caption1" style={styles.cashAvailable}>
            €{formattedCash} cash available
          </Text>
        </View>
      )}

      {/* Active P&L inline row */}
      <View style={styles.activePnlRow}>
        <Ionicons
          name={activePnl.isGain ? 'trending-up-outline' : 'trending-down-outline'}
          size={16}
          color={activePnl.isGain ? theme.colors.gain : theme.colors.loss}
        />
        <Text variant="headline" style={activePnl.isGain ? styles.pnlGain : styles.pnlLoss}>
          {activePnl.text}
        </Text>
        {activePnl.pct !== '' && (
          <Text variant="caption1" style={activePnl.isGain ? styles.pnlGainMuted : styles.pnlLossMuted}>
            {activePnl.pct}
          </Text>
        )}
        <Text variant="caption2" style={styles.periodLabel}>
          {activeDaily ? 'today' : 'all time'}
        </Text>
      </View>

      {/* P&L mode toggle + secondary row */}
      <View style={styles.bottomRow}>
        {/* Secondary P&L col */}
        <View style={styles.secondaryCol}>
          <Text variant="caption2" style={styles.secondaryLabel}>
            {activeDaily ? 'All Time' : 'Today'}
          </Text>
          <Text
            variant="caption1"
            style={
              (activeDaily ? totalFormatted : dailyFormatted).isGain
                ? styles.pnlGainSm
                : styles.pnlLossSm
            }
          >
            {activeDaily
              ? `${totalFormatted.text}${totalFormatted.pct}`
              : `${dailyFormatted.text}${dailyFormatted.pct}`}
          </Text>
        </View>

        {/* Toggle pill */}
        {onTogglePnlMode && (
          <Pressable
            onPress={onTogglePnlMode}
            style={styles.togglePill}
            accessibilityLabel={`Switch to ${activeDaily ? 'all-time' : 'daily'} P&L`}
            accessibilityRole="button"
          >
            <Ionicons
              name="swap-horizontal-outline"
              size={13}
              color={theme.colors.secondaryLabel}
            />
            <Text variant="caption2" style={styles.toggleText}>
              {activeDaily ? 'All Time' : 'Today'}
            </Text>
          </Pressable>
        )}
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
    marginTop: theme.spacing.p1,
  },
  cashRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p1,
  },
  cashAvailable: {
    color: theme.colors.tertiaryLabel,
    fontFamily: theme.fontFamily.mono,
  },
  // Active P&L — plain inline row, no tint background
  activePnlRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
    marginTop: theme.spacing.p1,
  },
  pnlGain: {
    color: theme.colors.gain,
    fontFamily: theme.fontFamily.mono,
  },
  pnlLoss: {
    color: theme.colors.loss,
    fontFamily: theme.fontFamily.mono,
  },
  pnlGainMuted: {
    color: theme.colors.gain,
    fontFamily: theme.fontFamily.mono,
    opacity: 0.7,
  },
  pnlLossMuted: {
    color: theme.colors.loss,
    fontFamily: theme.fontFamily.mono,
    opacity: 0.7,
  },
  periodLabel: {
    color: theme.colors.tertiaryLabel,
    marginLeft: theme.spacing.p1,
  },
  // Bottom row: secondary P&L + toggle
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.separator,
    paddingTop: theme.spacing.p3,
    marginTop: theme.spacing.p1,
  },
  secondaryCol: {
    gap: theme.spacing.p0_5,
  },
  secondaryLabel: {
    color: theme.colors.tertiaryLabel,
  },
  pnlGainSm: {
    color: theme.colors.gain,
    fontFamily: theme.fontFamily.mono,
  },
  pnlLossSm: {
    color: theme.colors.loss,
    fontFamily: theme.fontFamily.mono,
  },
  // Toggle pill — minimal, just icon + label
  togglePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p1,
    paddingHorizontal: theme.spacing.p3,
    paddingVertical: theme.spacing.p1,
    borderRadius: theme.radii.full,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.separator,
    backgroundColor: theme.colors.tertiaryBackground,
  },
  toggleText: {
    color: theme.colors.secondaryLabel,
    fontFamily: theme.fontFamily.medium,
  },
}));
