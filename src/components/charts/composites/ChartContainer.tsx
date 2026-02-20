// src/components/charts/composites/ChartContainer.tsx
// Convenience orchestrator that composes all chart companion pieces.
// Manages crosshair state bridge between chart and header.
//
// Usage:
//   <ChartContainer data={prices} assetName="AAPL" currentPrice={187.42} height={280} />
//
// Or with full control:
//   <ChartContainer
//     data={prices}
//     ohlcData={candles}
//     chartType="candle"
//     assetName="AAPL"
//     currentPrice={187.42}
//     height={280}
//     showToolbar
//     showHeader
//     showLegend
//     activeIndicators={[{ label: 'MA50', color: '#FFB74D' }]}
//     onTimeframeChange={handleTf}
//     onChartTypeChange={handleType}
//   />

import React, { memo, useState, useCallback, useMemo } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { useSharedValue } from 'react-native-reanimated';
import type { TimeSeriesPoint, OHLCVPoint } from '../core/chartTypes';
import { LineChart } from './LineChart';
import { CandlestickChart } from './CandlestickChart';
import { ChartHeader } from './ChartHeader';
import { ChartToolbar } from './ChartToolbar';
import { ChartLoadingSkeleton } from '../primitives/ChartLoadingSkeleton';
import { ChartLegend } from '../primitives/ChartLegend';
import { OHLCDisplay } from '../primitives/OHLCDisplay';
import type { ChartType } from './ChartTypeToggle';
import type { Timeframe } from '../core/chartTypes';
import type { ChartLegendItem } from '../primitives/ChartLegend';
import type { IndicatorConfig } from '../core/indicators';
import { calculateAllIndicators } from '../core/indicators';
import { RSIPane } from './RSIPane';
import { MACDPane } from './MACDPane';
import { Divider } from '../../primitives/Divider';

export interface ChartContainerProps {
  /** Time-series data for line/area charts */
  data: TimeSeriesPoint[];
  /** OHLCV data for candlestick mode (Phase 2 — currently renders as line) */
  ohlcData?: OHLCVPoint[];
  /** Chart height in pixels */
  height?: number;
  /** Asset display name */
  assetName?: string;
  /** Current price (shown in header) */
  currentPrice?: number;
  /** Price change amount */
  priceChange?: number;
  /** Price change percentage */
  priceChangePercent?: number;
  /** Whether data is loading */
  isLoading?: boolean;
  /** Show the ChartHeader above the chart */
  showHeader?: boolean;
  /** Show the ChartToolbar (type toggle + timeframe + indicator button) */
  showToolbar?: boolean;
  /** Show the ChartLegend below the chart */
  showLegend?: boolean;
  /** Show OHLC display (only relevant in candlestick mode) */
  showOHLC?: boolean;
  /** Active indicator legend items */
  activeIndicators?: ChartLegendItem[];
  /** Current chart type */
  chartType?: ChartType;
  /** Chart type change callback */
  onChartTypeChange?: (type: ChartType) => void;
  /** Available chart type options */
  chartTypeOptions?: ChartType[];
  /** Current timeframe */
  timeframe?: Timeframe;
  /** Timeframe change callback */
  onTimeframeChange?: (tf: Timeframe) => void;
  /** Available timeframes */
  timeframes?: Timeframe[];
  /** Indicator panel toggle callback */
  onToggleIndicators?: () => void;
  /** Whether indicator panel is visible */
  showIndicatorPanel?: boolean;
  /** Hide chart type toggle in toolbar */
  hideChartType?: boolean;
  /** Hide indicator toggle button in toolbar */
  hideIndicatorToggle?: boolean;
  /** Indicator configurations for overlay rendering */
  indicators?: IndicatorConfig[];
}

function ChartContainerComponent({
  data,
  ohlcData,
  height = 280,
  assetName,
  currentPrice,
  priceChange,
  priceChangePercent,
  isLoading = false,
  showHeader = false,
  showToolbar = false,
  showLegend = false,
  showOHLC = false,
  activeIndicators = [],
  chartType = 'line',
  onChartTypeChange,
  chartTypeOptions,
  timeframe = '1M',
  onTimeframeChange,
  timeframes,
  onToggleIndicators,
  showIndicatorPanel = false,
  hideChartType = false,
  hideIndicatorToggle = false,
  indicators = [],
}: ChartContainerProps): React.JSX.Element {
  // Internal state fallbacks if not controlled
  const [internalType, setInternalType] = useState<ChartType>(chartType);
  const [internalTf, setInternalTf] = useState<Timeframe>(timeframe);

  const activeType = onChartTypeChange ? chartType : internalType;
  const activeTf = onTimeframeChange ? timeframe : internalTf;

  const handleTypeChange = useCallback((type: ChartType) => {
    if (onChartTypeChange) onChartTypeChange(type);
    else setInternalType(type);
  }, [onChartTypeChange]);

  const handleTfChange = useCallback((tf: Timeframe) => {
    if (onTimeframeChange) onTimeframeChange(tf);
    else setInternalTf(tf);
  }, [onTimeframeChange]);

  // Crosshair-to-header bridge (SharedValues)
  const scrubPrice = useSharedValue(0);
  const isScrubbing = useSharedValue(false);

  // OHLC values from last data point (used for OHLC display fallback)
  const lastOhlc = useMemo(
    () => ohlcData && ohlcData.length > 0 ? ohlcData[ohlcData.length - 1] : undefined,
    [ohlcData],
  );

  // Determine if we should render candlestick mode
  const useCandlestick = activeType === 'candle' && ohlcData != null && ohlcData.length > 0;

  // Calculate indicator data for sub-panes (RSI, MACD)
  const sourceValues = useMemo(() => {
    if (useCandlestick && ohlcData) return ohlcData.map((d) => d.close);
    return data.map((d) => d.value);
  }, [useCandlestick, ohlcData, data]);

  const sourceTimestamps = useMemo(() => {
    if (useCandlestick && ohlcData) return ohlcData.map((d) => d.timestamp);
    return data.map((d) => d.timestamp);
  }, [useCandlestick, ohlcData, data]);

  const indicatorData = useMemo(() => {
    if (indicators.length === 0) return null;
    return calculateAllIndicators(sourceValues, indicators);
  }, [sourceValues, indicators]);

  const showRSI = indicatorData?.rsi != null && indicatorData.rsi.length > 0;
  const showMACD = indicatorData?.macd != null && indicatorData.macd.length > 0;
  const subPaneCount = (showRSI ? 1 : 0) + (showMACD ? 1 : 0);

  // Split height between main chart and sub-panes
  const subPaneHeight = 80;
  const mainChartHeight = subPaneCount > 0
    ? height - (subPaneCount * subPaneHeight) - (subPaneCount * 4) // 4px divider spacing each
    : height;

  return (
    <View style={styles.container}>
      {/* Header */}
      {showHeader && assetName != null && currentPrice != null && (
        <ChartHeader
          assetName={assetName}
          currentPrice={currentPrice}
          priceChange={priceChange}
          priceChangePercent={priceChangePercent}
          scrubPrice={scrubPrice}
          isScrubbing={isScrubbing}
        />
      )}

      {/* Toolbar */}
      {showToolbar && (
        <ChartToolbar
          chartType={activeType}
          onChartTypeChange={handleTypeChange}
          chartTypeOptions={chartTypeOptions}
          timeframe={activeTf}
          onTimeframeChange={handleTfChange}
          timeframes={timeframes}
          showIndicators={showIndicatorPanel}
          onToggleIndicators={onToggleIndicators}
          hideChartType={hideChartType}
          hideIndicatorToggle={hideIndicatorToggle}
        />
      )}

      {/* Chart or skeleton */}
      {isLoading ? (
        <ChartLoadingSkeleton height={height} />
      ) : useCandlestick ? (
        <CandlestickChart
          data={ohlcData!}
          height={mainChartHeight}
          showCrosshair
          showGrid
          showAxis
          showVolume
          indicators={indicators}
        />
      ) : (
        <LineChart
          data={data}
          height={mainChartHeight}
          showCrosshair
          showGrid
          showAxis
          indicators={indicators}
        />
      )}

      {/* Sub-panes: RSI */}
      {!isLoading && showRSI && indicatorData?.rsi && (
        <>
          <Divider bold />
          <RSIPane
            rsiData={indicatorData.rsi}
            timestamps={sourceTimestamps}
            height={subPaneHeight}
          />
        </>
      )}

      {/* Sub-panes: MACD */}
      {!isLoading && showMACD && indicatorData?.macd && (
        <>
          <Divider bold />
          <MACDPane
            macdData={indicatorData.macd}
            timestamps={sourceTimestamps}
            height={subPaneHeight}
          />
        </>
      )}

      {/* Legend */}
      {showLegend && activeIndicators.length > 0 && (
        <ChartLegend items={activeIndicators} />
      )}

      {/* OHLC display */}
      {showOHLC && lastOhlc && (
        <OHLCDisplay
          open={lastOhlc.open}
          high={lastOhlc.high}
          low={lastOhlc.low}
          close={lastOhlc.close}
          volume={lastOhlc.volume}
        />
      )}
    </View>
  );
}

ChartContainerComponent.displayName = 'ChartContainer';

export const ChartContainer = memo(ChartContainerComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    gap: theme.spacing.p1,
  },
}));
