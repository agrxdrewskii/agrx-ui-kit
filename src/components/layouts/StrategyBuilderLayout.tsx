// src/components/layouts/StrategyBuilderLayout.tsx
// Tier 2 Layout — Full strategy builder with leg inputs, payoff chart, and execution

import React, { memo, useCallback, useMemo } from 'react';
import { View, ScrollView, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard } from '../primitives';
import {
  StrategyLegInput,
  type StrategyLeg,
} from '../composites/StrategyLegInput';
import { PayoffDiagram, compositePayoff, findBreakevens } from '../charts/composites/PayoffDiagram';
import type { PayoffConfig } from '../charts/core/chartTypes';
import {
  BacktestResultDisplay,
  type BacktestResult,
} from '../composites/BacktestResultDisplay';

// ── Strategy Metrics (Max P/L + Breakevens) ─────────────────────────────────

const StrategyMetrics = memo(function StrategyMetrics({ config }: { config: PayoffConfig }) {
  const { theme } = useUnistyles();
  const metrics = useMemo(() => {
    const { legs, currentPrice } = config;
    if (legs.length === 0) return null;

    const strikes = legs.map((l) => l.strike);
    const minStrike = Math.min(...strikes);
    const maxStrike = Math.max(...strikes);
    const range = (maxStrike - minStrike) || currentPrice * 0.2;
    const priceMin = Math.max(0, minStrike - range * 1.5);
    const priceMax = maxStrike + range * 1.5;

    // Sample payoff across price range
    let maxProfit = -Infinity;
    let maxLoss = Infinity;
    const step = (priceMax - priceMin) / 500;
    for (let p = priceMin; p <= priceMax; p += step) {
      const pl = compositePayoff(legs, p);
      if (pl > maxProfit) maxProfit = pl;
      if (pl < maxLoss) maxLoss = pl;
    }

    // Check extremes for uncapped strategies
    const extremeHigh = compositePayoff(legs, currentPrice * 3);
    const extremeLow = compositePayoff(legs, 0);
    if (extremeHigh > maxProfit) maxProfit = extremeHigh;
    if (extremeLow < maxLoss) maxLoss = extremeLow;

    const isUnlimitedProfit = maxProfit > currentPrice * 2;
    const isUnlimitedLoss = Math.abs(maxLoss) > currentPrice * 2;

    const breakevens = findBreakevens(legs, priceMin, priceMax, 500);

    return { maxProfit, maxLoss, isUnlimitedProfit, isUnlimitedLoss, breakevens };
  }, [config]);

  if (!metrics) return null;

  return (
    <GlassCard style={metricsStyles.card}>
      <View style={metricsStyles.row}>
        <View style={metricsStyles.col}>
          <Text variant="caption1" style={metricsStyles.label}>Max Profit</Text>
          <Text variant="headline" style={{ color: theme.colors.gain, fontFamily: theme.fontFamily.mono }}>
            {metrics.isUnlimitedProfit ? 'Unlimited' : `+€${metrics.maxProfit.toFixed(0)}`}
          </Text>
        </View>
        <View style={metricsStyles.divider} />
        <View style={metricsStyles.col}>
          <Text variant="caption1" style={metricsStyles.label}>Max Loss</Text>
          <Text variant="headline" style={{ color: theme.colors.loss, fontFamily: theme.fontFamily.mono }}>
            {metrics.isUnlimitedLoss ? 'Unlimited' : `−€${Math.abs(metrics.maxLoss).toFixed(0)}`}
          </Text>
        </View>
      </View>
      {metrics.breakevens.length > 0 && (
        <View style={metricsStyles.breakevensRow}>
          <Text variant="caption1" style={metricsStyles.label}>
            Breakeven{metrics.breakevens.length > 1 ? 's' : ''}
          </Text>
          <Text variant="headline" style={{ color: theme.colors.label, fontFamily: theme.fontFamily.mono }}>
            {metrics.breakevens.map((b) => `€${b.toFixed(0)}`).join(' / ')}
          </Text>
        </View>
      )}
    </GlassCard>
  );
});
StrategyMetrics.displayName = 'StrategyMetrics';

const metricsStyles = StyleSheet.create((theme) => ({
  card: {
    gap: theme.spacing.p3,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  col: {
    flex: 1,
    alignItems: 'center',
    gap: theme.spacing.p1,
  },
  divider: {
    width: 1,
    backgroundColor: theme.colors.separator,
    marginHorizontal: theme.spacing.p2,
  },
  label: {
    color: theme.colors.secondaryLabel,
  },
  breakevensRow: {
    alignItems: 'center',
    gap: theme.spacing.p1,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.separator,
    paddingTop: theme.spacing.p2,
  },
}));

// Re-export types for consumers
export type { StrategyLeg, BacktestResult };

export interface StrategyBuilderLayoutProps {
  legs: StrategyLeg[];
  underlying: string;
  currentPrice: number;
  netDebitCredit: number;
  onAddLeg: () => void;
  onUpdateLeg: (id: string, updates: Partial<StrategyLeg>) => void;
  onRemoveLeg: (id: string) => void;
  onExecute: () => void;
  onBacktest?: () => void;
  backtestResult?: BacktestResult;
  onBack?: () => void;
  onBrowseTemplates?: () => void;
  style?: ViewStyle;
}

// ── Component ───────────────────────────────────────────────────────────────

function StrategyBuilderLayoutComponent({
  legs,
  underlying,
  currentPrice,
  netDebitCredit,
  onAddLeg,
  onUpdateLeg,
  onRemoveLeg,
  onExecute,
  onBacktest,
  backtestResult,
  onBack,
  onBrowseTemplates,
  style,
}: StrategyBuilderLayoutProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const insets = useSafeAreaInsets();

  const isCredit = netDebitCredit > 0;
  const canExecute = legs.length > 0;

  const handleBack = useCallback(() => {
    onBack?.();
  }, [onBack]);

  const handleTemplates = useCallback(() => {
    onBrowseTemplates?.();
  }, [onBrowseTemplates]);

  const handleAddLeg = useCallback(() => {
    onAddLeg();
  }, [onAddLeg]);

  const handleExecute = useCallback(() => {
    onExecute();
  }, [onExecute]);

  const handleBacktest = useCallback(() => {
    onBacktest?.();
  }, [onBacktest]);

  // Build multi-leg PayoffConfig from strategy legs
  const payoffConfig = useMemo(() => ({
    legs: legs.map((l) => ({
      type: l.type as 'call' | 'put',
      strike: l.strike,
      premium: l.premium,
      quantity: l.quantity,
      position: (l.action === 'buy' ? 'long' : 'short') as 'long' | 'short',
    })),
    currentPrice,
  }), [legs, currentPrice]);

  return (
    <View style={[styles.root, { paddingTop: insets.top }, style]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable
          onPress={handleBack}
          accessibilityLabel="Go back"
          accessibilityRole="button"
          hitSlop={8}
        >
          <Ionicons
            name="chevron-back"
            size={24}
            color={theme.colors.label}
          />
        </Pressable>
        <Text variant="title2" style={styles.headerTitle}>
          Strategy Builder
        </Text>
        <Pressable
          onPress={handleTemplates}
          accessibilityLabel="Browse strategy templates"
          accessibilityRole="button"
        >
          <Text variant="body" style={styles.templatesLink}>
            Templates
          </Text>
        </Pressable>
      </View>

      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Underlying info */}
        <GlassCard style={styles.underlyingCard}>
          <View style={styles.underlyingRow}>
            <Text variant="caption1" style={styles.underlyingLabel}>
              Underlying
            </Text>
            <Text variant="headline" style={styles.underlyingSymbol}>
              {underlying}
            </Text>
          </View>
          <View style={styles.underlyingRow}>
            <Text variant="caption1" style={styles.underlyingLabel}>
              Current Price
            </Text>
            <Text variant="headline" style={styles.underlyingPrice}>
              €{currentPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </Text>
          </View>
        </GlassCard>

        {/* Strategy legs */}
        {legs.map((leg, idx) => (
          <StrategyLegInput
            key={leg.id}
            leg={leg}
            index={idx}
            onUpdate={onUpdateLeg}
            onRemove={onRemoveLeg}
          />
        ))}

        {/* Add Leg */}
        {legs.length < 4 && (
          <Pressable
            onPress={handleAddLeg}
            style={styles.addLegButton}
            accessibilityLabel="Add another leg"
            accessibilityRole="button"
          >
            <View style={styles.addLegCircle}>
              <Ionicons
                name="add"
                size={20}
                color={theme.colors.accentButtonText}
              />
            </View>
            <Text variant="body" style={styles.addLegText}>
              Add Leg
            </Text>
          </Pressable>
        )}

        {/* Net debit/credit summary */}
        {legs.length > 0 && (
          <GlassCard style={styles.netCard}>
            <Text variant="caption1" style={styles.netLabel}>
              Net {isCredit ? 'Credit' : 'Debit'}
            </Text>
            <Text
              variant="title1"
              style={{
                ...styles.netValue,
                color: isCredit ? theme.colors.gain : theme.colors.loss,
              }}
            >
              {isCredit ? '+' : '−'}€{Math.abs(netDebitCredit).toFixed(2)}{' '}
              {isCredit ? 'Credit' : 'Debit'}
            </Text>
          </GlassCard>
        )}

        {/* Payoff Chart */}
        {legs.length > 0 && (
          <PayoffDiagram
            config={payoffConfig}
            height={200}
          />
        )}

        {/* Strategy Metrics — Max Profit / Max Loss / Breakevens */}
        {legs.length > 0 && (
          <StrategyMetrics config={payoffConfig} />
        )}

        {/* Backtest button */}
        {onBacktest && legs.length > 0 && (
          <Pressable
            onPress={handleBacktest}
            style={styles.backtestButton}
            accessibilityLabel="Run backtest"
            accessibilityRole="button"
          >
            <Ionicons
              name="flask-outline"
              size={18}
              color={theme.colors.accent}
            />
            <Text variant="headline" style={styles.backtestText}>
              Backtest Strategy
            </Text>
          </Pressable>
        )}

        {/* Backtest results */}
        {backtestResult && <BacktestResultDisplay result={backtestResult} />}

        {/* Bottom spacing */}
        <View style={{ height: insets.bottom + theme.spacing.p16 }} />
      </ScrollView>

      {/* Fixed bottom CTA */}
      <View
        style={[styles.bottomBar, { paddingBottom: insets.bottom + theme.spacing.p4 }]}
      >
        <Pressable
          onPress={handleExecute}
          style={[
            styles.executeCta,
            !canExecute && styles.executeCtaDisabled,
          ]}
          disabled={!canExecute}
          accessibilityLabel="Execute strategy"
          accessibilityRole="button"
        >
          <Text variant="headline" style={canExecute ? styles.executeCtaText : styles.executeCtaTextDisabled}>
            Execute Strategy
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

StrategyBuilderLayoutComponent.displayName = 'StrategyBuilderLayout';

export const StrategyBuilderLayout = memo(StrategyBuilderLayoutComponent);

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p3,
  },
  headerTitle: {
    color: theme.colors.headingPrimary,
  },
  templatesLink: {
    ...theme.typography.bodySemiBold,
    color: theme.colors.accent,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.p4,
    gap: theme.spacing.p3,
  },
  underlyingCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  underlyingRow: {
    gap: theme.spacing.p1,
  },
  underlyingLabel: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.tertiaryLabel,
  },
  underlyingSymbol: {
    ...theme.typography.headlineBold,
    color: theme.colors.label,
  },
  underlyingPrice: {
    color: theme.colors.accent,
    ...theme.typography.headlineBold,
    fontFamily: theme.fontFamily.mono,
  },
  addLegButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    gap: theme.spacing.p2,
    paddingVertical: theme.spacing.p3,
  },
  addLegCircle: {
    width: theme.sizes.avatarSm,
    height: theme.sizes.avatarSm,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addLegText: {
    ...theme.typography.bodySemiBold,
    color: theme.colors.accent,
  },
  netCard: {
    alignItems: 'center',
    gap: theme.spacing.p1,
  },
  netLabel: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.tertiaryLabel,
  },
  netValue: {
    ...theme.typography.title1,
    fontFamily: theme.fontFamily.mono,
  },
  backtestButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.p2,
    paddingVertical: theme.spacing.p3,
    borderRadius: theme.radii.md,
    borderWidth: 0.5,
    borderColor: theme.colors.accent,
  },
  backtestText: {
    color: theme.colors.accent,
  },
  bottomBar: {
    paddingHorizontal: theme.spacing.p4,
    paddingTop: theme.spacing.p3,
    backgroundColor: theme.colors.secondaryBackground,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.separator,
  },
  executeCta: {
    backgroundColor: theme.colors.accent,
    borderRadius: theme.radii.md,
    paddingVertical: theme.spacing.p4,
    alignItems: 'center',
  },
  executeCtaDisabled: {
    backgroundColor: theme.colors.tertiaryBackground,
  },
  executeCtaText: {
    ...theme.typography.headlineBold,
    color: theme.colors.accentButtonText,
  },
  executeCtaTextDisabled: {
    ...theme.typography.headlineBold,
    color: theme.colors.tertiaryLabel,
  },
}));
