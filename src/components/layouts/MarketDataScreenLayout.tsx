// src/components/layouts/MarketDataScreenLayout.tsx
// Tier 2 Layout — Market data screen with ticker, chart, controls, and asset details.
// Uses the Skia chart system (LineChart) with ChartToolbar controls.

import React, { memo, useState, useCallback, useMemo } from 'react';
import { View, ScrollView } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PriceTicker } from '../primitives/PriceTicker';
import { IconButton, GradientButton } from '../primitives';
import { ChartContainer } from '../charts/composites/ChartContainer';
import { IndicatorSelector } from '../composites/IndicatorSelector';
import { AssetDetails } from '../composites/AssetDetails';
import type { Indicator } from '../composites/IndicatorSelector';
import type { AssetMetric } from '../composites/AssetDetails';
import type { ChartType } from '../charts/composites/ChartTypeToggle';
import type { TimeSeriesPoint, OHLCVPoint, Timeframe } from '../charts/core/chartTypes';
import type { IndicatorConfig } from '../charts/core/indicators';

/** Legacy data shape — accepts both `price` and `value` fields for backwards compat */
export interface MarketDataPoint {
  timestamp: number;
  price: number;
  open?: number;
  high?: number;
  low?: number;
  close?: number;
  volume?: number;
}

export interface MarketDataScreenLayoutProps {
  symbol: string;
  name: string;
  currentPrice: number;
  change: number;
  changePercent?: number;
  chartData: MarketDataPoint[];
  metrics: AssetMetric[];
  onTimeframeChange?: (timeframe: Timeframe) => void;
  onIndicatorToggle?: (indicator: Indicator) => void;
  onBack?: () => void;
  onTrade?: () => void;
}

function MarketDataScreenLayoutComponent({
  symbol,
  name,
  currentPrice,
  change,
  changePercent,
  chartData,
  metrics,
  onTimeframeChange,
  onIndicatorToggle,
  onBack,
  onTrade,
}: MarketDataScreenLayoutProps): React.JSX.Element {
  const insets = useSafeAreaInsets();
  const { theme } = useUnistyles();
  const [timeframe, setTimeframe] = useState<Timeframe>('1M');
  const [selectedIndicators, setSelectedIndicators] = useState<Indicator[]>([]);
  const [showIndicators, setShowIndicators] = useState(false);
  const [chartType, setChartType] = useState<ChartType>('line');

  const handleTimeframeChange = useCallback(
    (tf: Timeframe) => {
      setTimeframe(tf);
      onTimeframeChange?.(tf);
    },
    [onTimeframeChange],
  );

  const handleChartTypeChange = useCallback((type: ChartType) => {
    setChartType(type);
  }, []);

  const handleIndicatorToggle = useCallback(
    (indicator: Indicator) => {
      setSelectedIndicators((prev) =>
        prev.includes(indicator)
          ? prev.filter((i) => i !== indicator)
          : [...prev, indicator],
      );
      onIndicatorToggle?.(indicator);
    },
    [onIndicatorToggle],
  );

  const toggleIndicators = useCallback(() => {
    setShowIndicators((prev) => !prev);
  }, []);

  // Map selected indicators → IndicatorConfig for ChartContainer
  const indicatorConfigs: IndicatorConfig[] = useMemo(() => {
    const map: Record<string, IndicatorConfig> = {
      MA50: { type: 'sma', period: 50, enabled: true },
      EMA20: { type: 'ema', period: 20, enabled: true },
      EMA12: { type: 'ema', period: 12, enabled: true },
      MACD: { type: 'macd', enabled: true },
      RSI: { type: 'rsi', period: 14, enabled: true },
      BB: { type: 'bollinger', period: 20, enabled: true },
    };
    return selectedIndicators
      .map((id) => map[id])
      .filter((c): c is IndicatorConfig => c != null);
  }, [selectedIndicators]);

  // Map legacy data → chart system types
  const lineData: TimeSeriesPoint[] = useMemo(
    () => chartData.map((d) => ({ timestamp: d.timestamp, value: d.price })),
    [chartData],
  );

  const ohlcData: OHLCVPoint[] = useMemo(
    () => chartData
      .filter((d) => d.open != null && d.high != null && d.low != null && d.close != null)
      .map((d) => ({
        timestamp: d.timestamp,
        open: d.open!,
        high: d.high!,
        low: d.low!,
        close: d.close!,
        volume: d.volume ?? 0,
      })),
    [chartData],
  );

  return (
    <View style={styles.root}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + theme.spacing.p2, paddingBottom: insets.bottom + theme.spacing.p16 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          {onBack && (
            <IconButton
              name="chevron-back"
              onPress={onBack}
              variant="ghost"
            />
          )}
          <View style={styles.headerSpacer} />
        </View>

        {/* Price Ticker */}
        <PriceTicker
          symbol={symbol}
          name={name}
          price={currentPrice}
          change={change}
          changePercent={changePercent}
        />

        {/* Unified Chart Container — handles chart type toggle, timeframe,
            candlestick/line switching, RSI/MACD sub-panes, crosshair, indicators */}
        <View style={styles.section}>
          <ChartContainer
            data={lineData}
            ohlcData={ohlcData.length >= 2 ? ohlcData : undefined}
            height={280}
            assetName={symbol}
            currentPrice={currentPrice}
            priceChange={change}
            priceChangePercent={changePercent}
            showHeader={false}
            showToolbar
            showLegend
            chartType={chartType}
            onChartTypeChange={handleChartTypeChange}
            timeframe={timeframe}
            onTimeframeChange={handleTimeframeChange}
            showIndicatorPanel={showIndicators}
            onToggleIndicators={toggleIndicators}
            indicators={indicatorConfigs}
          />
        </View>

        {/* Indicator Selector (collapsible) */}
        {showIndicators && (
          <View style={styles.section}>
            <IndicatorSelector
              available={['MA50', 'EMA20', 'EMA12', 'MACD', 'RSI', 'VOL', 'BB']}
              selected={selectedIndicators}
              onToggle={handleIndicatorToggle}
            />
          </View>
        )}

        {/* Asset Details */}
        <View style={styles.section}>
          <AssetDetails metrics={metrics} />
        </View>
      </ScrollView>

      {/* Fixed Trade CTA */}
      {onTrade && (
        <View
          style={[styles.ctaContainer, { paddingBottom: insets.bottom + theme.spacing.p4 }]}
        >
          <GradientButton onPress={onTrade}>
            Trade {symbol}
          </GradientButton>
        </View>
      )}
    </View>
  );
}

MarketDataScreenLayoutComponent.displayName = 'MarketDataScreenLayout';
export const MarketDataScreenLayout = memo(MarketDataScreenLayoutComponent);

const styles = StyleSheet.create((theme) => ({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scroll: {
    flex: 1,
  },
  content: {
    gap: theme.spacing.p2,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p2,
  },
  headerSpacer: {
    flex: 1,
  },
  section: {
    paddingHorizontal: theme.spacing.screenPx,
    gap: theme.spacing.p3,
  },
  ctaContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: theme.spacing.screenPx,
    paddingTop: theme.spacing.p3,
    backgroundColor: theme.colors.background,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.separator,
  },
}));
