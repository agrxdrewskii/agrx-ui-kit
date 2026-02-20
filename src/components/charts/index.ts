// src/components/charts/index.ts
// Barrel export for the AGRX chart system.

// ── Types ──
export type {
  TimeSeriesPoint,
  OHLCVPoint,
  PayoffLeg,
  PayoffConfig,
  AllocationSlice,
  EquityCurvePoint,
  IndicatorData,
  ChartOverlay,
  ChartSubPane,
  BarDataPoint,
  ChartPadding,
  Timeframe,
} from './core/chartTypes';

export { DEFAULT_CHART_PADDING, SPARKLINE_PADDING } from './core/chartTypes';

// ── Composites (primary public API) ──
export { LineChart } from './composites/LineChart';
export type { LineChartProps } from './composites/LineChart';
export { SparklineChart } from './composites/SparklineChart';
export type { SparklineChartProps } from './composites/SparklineChart';
export { CandlestickChart } from './composites/CandlestickChart';
export type { CandlestickChartProps } from './composites/CandlestickChart';
export { PayoffDiagram } from './composites/PayoffDiagram';
export type { PayoffDiagramProps } from './composites/PayoffDiagram';
export { EquityCurve } from './composites/EquityCurve';
export type { EquityCurveProps } from './composites/EquityCurve';
export { BarChart } from './composites/BarChart';
export type { BarChartProps } from './composites/BarChart';
export { ChartContainer } from './composites/ChartContainer';
export type { ChartContainerProps } from './composites/ChartContainer';
export { ChartHeader } from './composites/ChartHeader';
export type { ChartHeaderProps } from './composites/ChartHeader';
export { ChartToolbar } from './composites/ChartToolbar';
export type { ChartToolbarProps } from './composites/ChartToolbar';
export { ChartTypeToggle } from './composites/ChartTypeToggle';
export type { ChartType, ChartTypeToggleProps } from './composites/ChartTypeToggle';
export { IndicatorOverlay } from './composites/IndicatorOverlay';
export type { IndicatorOverlayProps } from './composites/IndicatorOverlay';
export { IndicatorSelector } from './composites/IndicatorSelector';
export type { IndicatorSelectorProps } from './composites/IndicatorSelector';
export { TimeframeSelector } from './composites/TimeframeSelector';
export type { TimeframeSelectorProps } from './composites/TimeframeSelector';
export { DonutChart } from './composites/DonutChart';
export type { DonutChartProps } from './composites/DonutChart';
export { RSIPane } from './composites/RSIPane';
export type { RSIPaneProps } from './composites/RSIPane';
export { MACDPane } from './composites/MACDPane';
export type { MACDPaneProps } from './composites/MACDPane';

// ── Primitives ──
export { ChartPath } from './primitives/ChartPath';
export { ChartGrid } from './primitives/ChartGrid';
export { ChartAxis } from './primitives/ChartAxis';
export { ChartCrosshair } from './primitives/ChartCrosshair';
export { CandlestickGroup } from './primitives/CandlestickGroup';
export type { CandlestickGroupProps } from './primitives/CandlestickGroup';
export { VolumeBarGroup } from './primitives/VolumeBarGroup';
export type { VolumeBarGroupProps } from './primitives/VolumeBarGroup';
export { OHLCCrosshair } from './primitives/OHLCCrosshair';
export { ChartLegend } from './primitives/ChartLegend';
export type { ChartLegendItem, ChartLegendProps } from './primitives/ChartLegend';
export { OHLCDisplay } from './primitives/OHLCDisplay';
export type { OHLCDisplayProps } from './primitives/OHLCDisplay';
export { ChartLoadingSkeleton } from './primitives/ChartLoadingSkeleton';
export type { ChartLoadingSkeletonProps } from './primitives/ChartLoadingSkeleton';
export { TimeframePill } from './primitives/TimeframePill';
export type { TimeframePillProps } from './primitives/TimeframePill';
export { CurrentPriceLine } from './primitives/CurrentPriceLine';
export type { CurrentPriceLineProps } from './primitives/CurrentPriceLine';

// ── Core (for advanced/custom chart building) ──
export { ChartCanvas, useChartDimensions } from './core/ChartCanvas';
export { useChartScales } from './core/useChartScales';
export { usePathBuilder } from './core/usePathBuilder';
export { useChartGesture, fireSelectionHaptic } from './core/useChartGesture';
export { useCrosshair, precomputePositions } from './core/useCrosshair';
export { useOHLCScales } from './core/useOHLCScales';
export { useAnimatedPath } from './core/useAnimatedPath';
export type { AnimatedPathResult } from './core/useAnimatedPath';
export { useChartColors } from './core/useChartColors';
export type { ChartColors } from './core/useChartColors';
export { calculateAllIndicators, calculateIndicator } from './core/indicators';
export type {
  SMAResult,
  EMAResult,
  RSIResult,
  MACDResult,
  BollingerBandsResult,
  IndicatorConfig,
  IndicatorType,
} from './core/indicators';
