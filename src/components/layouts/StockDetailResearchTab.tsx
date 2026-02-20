// src/components/layouts/StockDetailResearchTab.tsx
// Tier 2 Layout — Research tab within stock detail showing metrics, ratings, financials

import React, { memo, useCallback } from 'react';
import { ScrollView } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { MetricChip } from '../composites/MetricChip';
import { AnalystRatingMeter } from '../composites/AnalystRatingMeter';
import { FinancialStatementTable } from '../composites/FinancialStatementTable';
import type { AnalystRating } from '../composites/AnalystRatingMeter';
import type { FinancialStatement } from '../composites/FinancialStatementTable';

// ── Types ────────────────────────────────────────────────────────
export interface StockDetailResearchTabProps {
  symbol: string;
  rating: AnalystRating;
  statements: FinancialStatement[];
  metrics: Array<{ label: string; value: string; trend?: 'up' | 'down' | 'flat' }>;
  style?: ViewStyle;
}

// ── Component ────────────────────────────────────────────────────
function StockDetailResearchTabComponent({
  symbol,
  rating,
  statements,
  metrics,
  style,
}: StockDetailResearchTabProps) {
  const handleMetricPress = useCallback((_label: string) => {
    // Placeholder for metric detail navigation
  }, []);

  return (
    <ScrollView
      style={[styles.root, style]}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Metrics row */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.metricsRow}
      >
        {metrics.map((m) => (
          <MetricChip
            key={m.label}
            label={m.label}
            value={m.value}
            trend={m.trend}
            onPress={() => handleMetricPress(m.label)}
          />
        ))}
      </ScrollView>

      {/* Analyst rating */}
      <AnalystRatingMeter rating={rating} symbol={symbol} />

      {/* Financial statements */}
      <FinancialStatementTable statements={statements} />
    </ScrollView>
  );
}

StockDetailResearchTabComponent.displayName = 'StockDetailResearchTab';

export const StockDetailResearchTab = memo(StockDetailResearchTabComponent);
export default StockDetailResearchTab;

// ── Styles ───────────────────────────────────────────────────────
const styles = StyleSheet.create((theme) => ({
  root: {
    flex: 1,
  },
  contentContainer: {
    gap: theme.spacing.p4,
    paddingBottom: theme.spacing.sectionGap,
  },
  metricsRow: {
    gap: theme.spacing.p2,
    paddingHorizontal: theme.spacing.p1,
  },
}));
