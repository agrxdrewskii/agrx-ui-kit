// src/components/composites/PerformanceChart.tsx
// Tier 1 Composite — Performance chart with time period selector pills.
// Thin wrapper around the chart system's LineChart + ChartToolbar.

import React, { memo, useState, useCallback, useMemo } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Text, GlassCard } from '../primitives';
import { LineChart } from '../charts/composites/LineChart';
import { ChartToolbar } from '../charts/composites/ChartToolbar';
import type { TimeSeriesPoint, Timeframe } from '../charts/core/chartTypes';

export interface PerformanceChartProps {
  data: Array<{ timestamp: number; value: number }>;
  height?: number;
  /** Available timeframes (default: 1D, 1W, 1M, 3M, 1Y, All) */
  timeframes?: Timeframe[];
}

const CUTOFF_MS: Record<Timeframe, number> = {
  '1D': 24 * 60 * 60 * 1000,
  '1W': 7 * 24 * 60 * 60 * 1000,
  '1M': 30 * 24 * 60 * 60 * 1000,
  '3M': 90 * 24 * 60 * 60 * 1000,
  '1Y': 365 * 24 * 60 * 60 * 1000,
  'All': 0,
};

function PerformanceChartComponent({
  data,
  height = 220,
  timeframes,
}: PerformanceChartProps): React.JSX.Element {
  const [timeframe, setTimeframe] = useState<Timeframe>('1M');

  const handleTimeframeChange = useCallback((tf: Timeframe) => {
    setTimeframe(tf);
  }, []);

  const filteredData: TimeSeriesPoint[] = useMemo(() => {
    if (data.length === 0) return [];

    const cutoff = CUTOFF_MS[timeframe];
    if (cutoff === 0) return data.map((d) => ({ timestamp: d.timestamp, value: d.value }));

    const now = Date.now();
    const threshold = now - cutoff;
    return data
      .filter((d) => d.timestamp >= threshold)
      .map((d) => ({ timestamp: d.timestamp, value: d.value }));
  }, [data, timeframe]);

  return (
    <GlassCard style={styles.card}>
      <View style={styles.header}>
        <Text variant="headline" style={styles.title}>
          Performance
        </Text>
      </View>

      <ChartToolbar
        chartType="line"
        onChartTypeChange={() => {}}
        timeframe={timeframe}
        onTimeframeChange={handleTimeframeChange}
        timeframes={timeframes}
        hideChartType
        hideIndicatorToggle
      />

      <LineChart
        data={filteredData}
        height={height}
        showGrid
        showAxis
        showCrosshair
      />
    </GlassCard>
  );
}

PerformanceChartComponent.displayName = 'PerformanceChart';

export const PerformanceChart = memo(PerformanceChartComponent);

const styles = StyleSheet.create((theme) => ({
  card: {
    gap: theme.spacing.p2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    color: theme.colors.label,
  },
}));
