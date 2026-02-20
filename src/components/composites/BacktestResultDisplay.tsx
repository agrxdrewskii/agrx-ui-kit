// src/components/composites/BacktestResultDisplay.tsx
// Tier 1 Composite — Backtest results card with stats grid

import React, { memo, useMemo } from 'react';
import { View } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard } from '../primitives';

// ── Types ───────────────────────────────────────────────────────────────────

export interface BacktestResult {
  startDate: string;
  endDate: string;
  totalReturn: number;
  maxDrawdown: number;
  winRate: number;
  totalTrades: number;
  netPnl: number;
}

export interface BacktestResultDisplayProps {
  result: BacktestResult;
  style?: ViewStyle;
}

// ── Helpers ─────────────────────────────────────────────────────────────────

function formatDate(iso: string): string {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  } catch {
    return iso;
  }
}

// ── Component ───────────────────────────────────────────────────────────────

function BacktestResultDisplayComponent({
  result,
  style,
}: BacktestResultDisplayProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const returnColor = useMemo(
    () => (result.totalReturn >= 0 ? theme.colors.gain : theme.colors.loss),
    [result.totalReturn, theme.colors.gain, theme.colors.loss],
  );

  const pnlColor = useMemo(
    () => (result.netPnl >= 0 ? theme.colors.gain : theme.colors.loss),
    [result.netPnl, theme.colors.gain, theme.colors.loss],
  );

  const sharpeEstimate = useMemo(() => {
    if (result.totalTrades === 0) return '—';
    // Simplified Sharpe-like metric: return / |drawdown|
    const dd = Math.abs(result.maxDrawdown);
    if (dd === 0) return '∞';
    return (result.totalReturn / dd).toFixed(2);
  }, [result.totalReturn, result.maxDrawdown, result.totalTrades]);

  return (
    <GlassCard style={[styles.card, style]}>
      {/* Header */}
      <View style={styles.header}>
        <Ionicons
          name="flask-outline"
          size={20}
          color={theme.colors.accent}
        />
        <Text variant="headline" style={styles.title}>
          Backtest Results
        </Text>
      </View>

      {/* Date range */}
      <View style={styles.dateRow}>
        <Ionicons
          name="calendar-outline"
          size={14}
          color={theme.colors.tertiaryLabel}
        />
        <Text variant="caption1" style={styles.dateText}>
          {formatDate(result.startDate)} — {formatDate(result.endDate)}
        </Text>
      </View>

      {/* Divider */}
      <View style={styles.divider} />

      {/* Stats grid 2×3 */}
      <View style={styles.grid}>
        {/* Row 1 */}
        <View style={styles.statCell}>
          <Text variant="caption1" style={styles.statLabel}>
            Total Return
          </Text>
          <Text variant="title3" style={{ ...styles.statValue, color: returnColor }}>
            {result.totalReturn >= 0 ? '+' : '−'}
            {Math.abs(result.totalReturn).toFixed(1)}%
          </Text>
        </View>
        <View style={[styles.statCell, styles.statCellDanger]}>
          <Text variant="caption1" style={styles.statLabel}>
            Max Drawdown
          </Text>
          <Text variant="title3" style={{ ...styles.statValue, color: theme.colors.loss }}>
            −{Math.abs(result.maxDrawdown).toFixed(1)}%
          </Text>
        </View>

        {/* Row 2 */}
        <View style={styles.statCell}>
          <Text variant="caption1" style={styles.statLabel}>
            Win Rate
          </Text>
          <Text variant="title3" style={styles.statValue}>
            {result.winRate.toFixed(0)}%
          </Text>
        </View>
        <View style={styles.statCell}>
          <Text variant="caption1" style={styles.statLabel}>
            Total Trades
          </Text>
          <Text variant="title3" style={styles.statValue}>
            {result.totalTrades}
          </Text>
        </View>

        {/* Row 3 */}
        <View style={[styles.statCell, result.netPnl < 0 && styles.statCellDanger]}>
          <Text variant="caption1" style={styles.statLabel}>
            Net P&L
          </Text>
          <Text variant="title3" style={{ ...styles.statValue, color: pnlColor }}>
            {result.netPnl >= 0 ? '+' : '−'}€{Math.abs(result.netPnl).toFixed(2)}
          </Text>
        </View>
        <View style={styles.statCell}>
          <Text variant="caption1" style={styles.statLabel}>
            Return / DD
          </Text>
          <Text variant="title3" style={styles.statValue}>
            {sharpeEstimate}
          </Text>
        </View>
      </View>
    </GlassCard>
  );
}

BacktestResultDisplayComponent.displayName = 'BacktestResultDisplay';

export default memo(BacktestResultDisplayComponent);

// Named export for barrel
export const BacktestResultDisplay = memo(BacktestResultDisplayComponent);
BacktestResultDisplay.displayName = 'BacktestResultDisplay';

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  card: {
    gap: theme.spacing.p3,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  title: {
    ...theme.typography.headlineBold,
    color: theme.colors.label,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p1,
  },
  dateText: {
    color: theme.colors.secondaryLabel,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: theme.colors.separator,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  statCell: {
    width: '50%',
    paddingVertical: theme.spacing.p2,
    gap: theme.spacing.p1,
  },
  statCellDanger: {
    backgroundColor: theme.colors.lossTint,
    borderRadius: theme.radii.sm,
    paddingHorizontal: theme.spacing.p2,
  },
  statLabel: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.tertiaryLabel,
  },
  statValue: {
    color: theme.colors.label,
    ...theme.typography.title3Bold,
    fontFamily: theme.fontFamily.mono,
  },
}));
