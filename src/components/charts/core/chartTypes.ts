// src/components/charts/core/chartTypes.ts
// Single source of truth for all chart system data interfaces.

/** Single point in a time-value series (line charts, sparklines, equity curves) */
export interface TimeSeriesPoint {
  /** Unix timestamp in milliseconds */
  timestamp: number;
  /** Numeric value (price, equity, indicator value) */
  value: number;
}

/** Indicator data for overlay rendering */
export interface IndicatorData {
  sma?: number[];
  ema?: number[];
  rsi?: number[];
  macd?: Array<{ macd: number; signal: number; histogram: number }>;
  bollingerBands?: Array<{ upper: number; middle: number; lower: number }>;
}

/** Single OHLCV candlestick point */
export interface OHLCVPoint {
  /** Unix timestamp in milliseconds */
  timestamp: number;
  open: number;
  high: number;
  low: number;
  close: number;
  /** Trading volume for this period */
  volume: number;
}

/** Single leg of an options payoff diagram */
export interface PayoffLeg {
  type: 'call' | 'put';
  strike: number;
  /** Premium paid (long) or received (short) per contract */
  premium: number;
  quantity: number;
  position: 'long' | 'short';
}

/** Configuration for a complete payoff diagram (supports multi-leg strategies) */
export interface PayoffConfig {
  legs: PayoffLeg[];
  /** Current underlying price — renders as vertical marker */
  currentPrice: number;
}

/** Single slice in an allocation donut chart */
export interface AllocationSlice {
  label: string;
  /** Absolute value — chart computes percentages */
  value: number;
  color: string;
}

/** Single point on an equity curve with drawdown tracking */
export interface EquityCurvePoint {
  timestamp: number;
  equity: number;
  /** Drawdown from peak as a negative decimal (e.g., -0.12 = -12%) */
  drawdown: number;
}

/** Overlay indicator rendered on the main chart canvas */
export interface ChartOverlay {
  type: 'sma' | 'ema' | 'bollinger_upper' | 'bollinger_lower' | 'bollinger_mid';
  data: TimeSeriesPoint[];
  color: string;
}

/** Sub-pane indicator rendered below the main chart */
export interface ChartSubPane {
  type: 'rsi' | 'macd' | 'macd_signal' | 'macd_histogram';
  data: TimeSeriesPoint[];
  height: number;
}

/** Generic bar chart data point */
export interface BarDataPoint {
  label: string;
  value: number;
  color?: string;
}

/** Timeframe options for chart data resolution */
export type Timeframe = '1D' | '1W' | '1M' | '3M' | '1Y' | 'All';

/** Chart padding insets */
export interface ChartPadding {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

/** Default padding for charts with axes */
export const DEFAULT_CHART_PADDING: ChartPadding = {
  top: 8,
  right: 52,
  bottom: 24,
  left: 8,
};

/** Padding for sparklines (no axes) */
export const SPARKLINE_PADDING: ChartPadding = {
  top: 2,
  right: 2,
  bottom: 2,
  left: 2,
};
