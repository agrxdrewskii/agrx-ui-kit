# AGRX Chart System — Infrastructure PRD

**Version:** 1.0  
**Date:** 2026-02-16  
**Dependencies:** `@shopify/react-native-skia`, `d3-scale`, `react-native-reanimated`, `react-native-gesture-handler`

---

## 1. Overview

AGRX uses a **custom charting system** built entirely on `@shopify/react-native-skia` and `d3-scale`. No third-party chart libraries (no wagmi-charts, no victory-native). All rendering is GPU-accelerated via Skia's Metal/OpenGL backend, targeting 60fps with 1000+ data points. Both libraries integrate cleanly with our existing Reanimated 3 + Gesture Handler stack for worklet-compatible crosshair scrubbing and animated dataset transitions.

---

## 2. Chart Types

| # | Type | Description | Used By (Screens) | Priority |
|:--|:-----|:------------|:-------------------|:---------|
| 1 | **Line/Area** | Time-series line with gradient fill below. Gain/loss dynamic coloring. | Market Data, Portfolio, Portfolio Detail, Leader Profile, Demo Mode | P0 |
| 2 | **Candlestick** | OHLC rect bodies + line wicks. Volume bars below (25% height). | Market Data (advanced mode) | P0 |
| 3 | **Sparkline** | Minimal 32–48px line. No axes, no interaction. Gain/loss color. | Watchlist items, Holdings list, Share Cards | P0 |
| 4 | **Payoff Diagram** | Multi-leg options payoff. Green above zero, red below. Breakeven markers. | Options Chain, Trade Execution Sheet, Strategy Builder | P0 |
| 5 | **Equity Curve** | Line chart of equity over time. Drawdown periods shaded with `lossSoft`. | Backtest Results | P1 |
| 6 | **Bar Chart** | Vertical bars. Optional grouped/stacked. Category axis labels. | Gamification stats, P&L breakdown | P1 |
| 7 | **Allocation Donut** | Ring chart with outside labels. Tap segment to highlight. | Portfolio composition | P1 |
| 8 | **Technical Indicator Overlays** | SMA, EMA, Bollinger overlay paths on main chart; RSI, MACD sub-panes. | Market Data (advanced mode) | EVO |

---

## 3. Data Interfaces

```typescript
// src/components/charts/core/chartTypes.ts

/** Single point in a time-value series (line charts, sparklines, equity curves) */
export interface TimeSeriesPoint {
  /** Unix timestamp in milliseconds */
  timestamp: number;
  /** Numeric value (price, equity, indicator value) */
  value: number;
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
  /** Strike price */
  strike: number;
  /** Premium paid (long) or received (short) per contract */
  premium: number;
  /** Number of contracts */
  quantity: number;
  /** Long = bought, Short = sold/written */
  position: 'long' | 'short';
}

/** Configuration for a complete payoff diagram (supports multi-leg strategies) */
export interface PayoffConfig {
  /** Array of option legs (1 for single, 2–4 for spreads/condors) */
  legs: PayoffLeg[];
  /** Current underlying price — renders as vertical marker */
  currentPrice: number;
}

/** Single slice in an allocation donut chart */
export interface AllocationSlice {
  /** Display label (e.g., "Tech", "Energy") */
  label: string;
  /** Numeric value (absolute — chart computes percentages) */
  value: number;
  /** Hex color for this segment */
  color: string;
}

/** Single point on an equity curve with drawdown tracking */
export interface EquityCurvePoint {
  /** Unix timestamp in milliseconds */
  timestamp: number;
  /** Portfolio equity value */
  equity: number;
  /** Drawdown from peak as a negative decimal (e.g., -0.12 = -12%) */
  drawdown: number;
}

/**
 * Theme-aware chart colors — maps directly to theme.colors.* tokens.
 * Passed to all chart components via useStyles() or explicit prop.
 */
export interface ChartThemeConfig {
  /** Primary line stroke color — theme.colors.accent */
  lineColor: string;
  /** Area fill gradient — { top: string; bottom: string } */
  fillGradient: { top: string; bottom: string };
  /** Horizontal grid lines — theme.colors.separator */
  gridColor: string;
  /** Axis label text — theme.colors.tertiaryLabel */
  axisLabelColor: string;
  /** Crosshair vertical line — theme.colors.secondaryLabel */
  crosshairColor: string;
  /** Positive P&L, buy side — theme.colors.gain */
  gainColor: string;
  /** Negative P&L, sell side — theme.colors.loss */
  lossColor: string;
  /** Gain candle body (hollow or filled) — theme.colors.gain */
  candleGainFill: string;
  /** Loss candle body (filled) — theme.colors.loss */
  candleLossFill: string;
  /** Volume bar default — theme.colors.secondaryLabel @ 30% opacity */
  volumeBarColor: string;
  /** Tooltip background — theme.colors.floatingBackground */
  tooltipBg: string;
  /** Tooltip text — theme.colors.label */
  tooltipText: string;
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
```

---

## 4. Functional Requirements

### FR-1: Chart Core

| ID | Acceptance Criteria |
|:---|:--------------------|
| FR-1.1 | `ChartCanvas` wraps Skia `<Canvas>` inside `GestureDetector`, handles `onLayout` for responsive width |
| FR-1.2 | `useChartScales` returns `{ xScale, yScale }` via `d3-scale` (`scaleTime` + `scaleLinear`), auto-computes domain with 5% Y-axis padding |
| FR-1.3 | `useChartGesture` returns `Gesture.Pan()` config + shared values `(fingerX, fingerY, isActive)`. Long-press activates crosshair |
| FR-1.4 | `useCrosshair` takes `fingerX` + path, returns `{ cx, cy, dataIndex, dataPoint }` via cubic solver (worklet-compatible) |
| FR-1.5 | `usePathBuilder` takes data + scales, returns Skia `Path` built with `cubicTo()`. Memoized. Downsamples for 1000+ points |
| FR-1.6 | All chart primitives consume `ChartThemeConfig` from Unistyles theme context |

### FR-2: Line/Area Chart

| ID | Acceptance Criteria |
|:---|:--------------------|
| FR-2.1 | Renders smooth cubic Bézier path with `accent` stroke (2px) |
| FR-2.2 | Area fill uses `<LinearGradient>` from `accent @ 30%` → `transparent` |
| FR-2.3 | Crosshair scrub shows price + date/time tooltip, triggered by long-press |
| FR-2.4 | Period selector integration: accepts `data` prop, animates path transition via `path.interpolate()` |
| FR-2.5 | Dynamic gain/loss coloring: line + fill use `gainColor` if last > first, `lossColor` if last < first |
| FR-2.6 | Haptic feedback on crosshair activation and data point snap |

### FR-3: Candlestick Chart

| ID | Acceptance Criteria |
|:---|:--------------------|
| FR-3.1 | Renders OHLC as `<Rect>` bodies + `<Line>` wicks per point |
| FR-3.2 | Gain candle: green outline, hollow body. Loss candle: red filled body |
| FR-3.3 | Volume bars render below main chart area (25% of total height) |
| FR-3.4 | Volume bar color matches candle direction (gain/loss) |
| FR-3.5 | Crosshair tooltip shows O, H, L, C, V values |
| FR-3.6 | Body width auto-calculated: `(availableWidth / pointCount) * 0.7` |

### FR-4: Sparkline

| ID | Acceptance Criteria |
|:---|:--------------------|
| FR-4.1 | Default height: 48px. No grid, no axes, no crosshair, no interaction |
| FR-4.2 | Single line path, 1.5px stroke |
| FR-4.3 | Gain/loss line color based on first vs last value |
| FR-4.4 | Renders inline in `FlatList` items with zero jank |

### FR-5: Payoff Diagram

| ID | Acceptance Criteria |
|:---|:--------------------|
| FR-5.1 | Computes composite payoff by iterating price range (±30% from current price) and summing each leg's P&L |
| FR-5.2 | Green (`gainColor`) fill above zero line, red (`lossColor`) fill below zero line |
| FR-5.3 | Breakeven points rendered as vertical dashed lines with price labels |
| FR-5.4 | Max profit / max loss labels displayed at chart extremes |
| FR-5.5 | Current price rendered as vertical solid line with marker |
| FR-5.6 | Updates instantly on leg add/remove/change (no debounce) |
| FR-5.7 | Supports 1–4 legs (single options, spreads, condors, butterflies) |

### FR-6: Equity Curve

| ID | Acceptance Criteria |
|:---|:--------------------|
| FR-6.1 | Primary line shows equity value over time using `accent` stroke |
| FR-6.2 | Drawdown periods filled with `lossSoft` between peak equity and current equity |
| FR-6.3 | Max drawdown point marked with label showing percentage |
| FR-6.4 | Crosshair shows equity value + drawdown % at scrubbed point |

### FR-7: Technical Indicators

| ID | Acceptance Criteria |
|:---|:--------------------|
| FR-7.1 | Overlay paths (SMA, EMA, Bollinger Bands) render on same canvas as candlestick chart |
| FR-7.2 | Each overlay has distinct configurable color |
| FR-7.3 | Sub-pane charts (RSI, MACD) render below main chart with own Y-axis scale |
| FR-7.4 | RSI shows horizontal reference lines at 30 and 70 |
| FR-7.5 | MACD shows signal line, MACD line, and histogram bars |

### FR-8: Allocation Donut

| ID | Acceptance Criteria |
|:---|:--------------------|
| FR-8.1 | Ring chart using Skia arcs. Inner radius = 60% of outer |
| FR-8.2 | Labels positioned outside ring with leader lines |
| FR-8.3 | Tap segment to highlight: scale up segment + show percentage in center |
| FR-8.4 | Smooth entry animation (arcs draw sequentially) |

### FR-9: Bar Chart

| ID | Acceptance Criteria |
|:---|:--------------------|
| FR-9.1 | Vertical `<Rect>` bars with rounded top corners (`radii.xs`) |
| FR-9.2 | X-axis: category labels. Y-axis: value labels |
| FR-9.3 | Optional grouped mode: multiple bars per category |
| FR-9.4 | Bar entry animation (grow from baseline) |

---

## 5. Non-Functional Requirements

| Requirement | Target |
|:------------|:-------|
| Frame rate | 60fps with 1000+ data points |
| Gesture response | < 16ms from touch to crosshair update |
| Dataset transition | < 300ms animated path interpolation |
| Theme support | All 3 themes (dark, light, oled) — zero hardcoded colors |
| Accessibility | VoiceOver data summary: "Line chart showing [asset] from [date] to [date]. Current price [value]" |
| Memory | No leaks on dataset changes — Skia paths properly disposed |
| Responsiveness | Width derived from `onLayout` — no hardcoded pixel values |
| Bundle size | `@shopify/react-native-skia` + `d3-scale` total < 500KB gzipped |

---

## 6. Component Architecture

```
src/components/charts/
├── core/
│   ├── chartTypes.ts
│   ├── ChartCanvas.tsx
│   ├── useChartScales.ts
│   ├── useChartGesture.ts
│   ├── useCrosshair.ts
│   ├── usePathBuilder.ts
│   └── indicators.ts
├── primitives/
│   ├── ChartPath.tsx
│   ├── ChartGrid.tsx
│   ├── ChartAxis.tsx
│   ├── ChartCrosshair.tsx
│   ├── CandlestickGroup.tsx
│   └── VolumeBarGroup.tsx
└── composites/
    ├── LineChart.tsx
    ├── CandlestickChart.tsx
    ├── SparklineChart.tsx
    ├── PayoffDiagram.tsx
    ├── EquityCurve.tsx
    ├── AllocationDonut.tsx
    └── BarChart.tsx
```

### Core Utilities

| Utility | Role |
|:--------|:-----|
| `chartTypes.ts` | All TypeScript interfaces and type exports for the chart system. Single source of truth for data shapes. |
| `ChartCanvas.tsx` | Wraps Skia `<Canvas>` inside `GestureDetector`. Handles `onLayout` for responsive width/height. Accepts `children` (chart primitives). Provides layout dimensions via context. |
| `useChartScales.ts` | Returns `{ xScale, yScale }` built from `d3-scaleTime` and `d3-scaleLinear`. Auto-computes domain from data array with configurable Y-axis padding (default 5%). Memoized on data reference. |
| `useChartGesture.ts` | Returns `Gesture.Pan()` composed gesture config + Reanimated shared values `(fingerX, fingerY, isActive)`. Long-press (200ms) activates crosshair mode. Triggers haptic on activation. |
| `useCrosshair.ts` | Takes `fingerX` shared value + Skia path commands. Returns `{ cx, cy, dataIndex, dataPoint }` computed on the UI thread via worklet-compatible cubic Y-for-X solver. Snaps to nearest data point. |
| `usePathBuilder.ts` | Takes `TimeSeriesPoint[]` + scales, returns Skia `Path` using `cubicTo()` for smooth Bézier curves. Also builds closed gradient path (line → bottom-right → bottom-left). Memoized. Applies pixel-ratio-aware downsampling for datasets > 1000 points. |
| `indicators.ts` | Pure math functions: `sma()`, `ema()`, `bollingerBands()`, `rsi()`, `macd()`. All accept `TimeSeriesPoint[]` + config params, return `TimeSeriesPoint[]`. No side effects. |

---

## 7. Screen Integration Map

| Screen | Component | Height | Data Prop | Interactions |
|:-------|:----------|:-------|:----------|:-------------|
| `MarketDataScreenLayout` | `LineChart` / `CandlestickChart` | 280px | `TimeSeriesPoint[]` / `OHLCVPoint[]` | Timeframe toggle, chart type toggle, indicator selector, crosshair scrub |
| `PortfolioScreenLayout` | `LineChart` | 220px | `TimeSeriesPoint[]` | Period pills, crosshair scrub |
| `PortfolioDetailLayout` | `LineChart` | 220px | `TimeSeriesPoint[]` | Period pills, crosshair scrub |
| `OptionsChainLayout` | `PayoffDiagram` | 180px | `PayoffConfig` | Updates on contract selection |
| `TradeExecutionSheetLayout` | `PayoffDiagram` | 180px | `PayoffConfig` | None (static preview) |
| `StrategyBuilderLayout` | `PayoffDiagram` | 200px | `PayoffConfig` (multi-leg) | Live updates on leg add/remove/edit |
| `BacktestResultDisplay` | `EquityCurve` | 180px | `EquityCurvePoint[]` | Crosshair scrub |
| `LeaderProfileLayout` | `LineChart` | 250px | `TimeSeriesPoint[]` | Period pills |
| `DemoModeScreenLayout` | `LineChart` | 220px | `TimeSeriesPoint[]` | Period pills |
| `ShareCardTemplate` | `SparklineChart` | 48px | `TimeSeriesPoint[]` | None |
| Watchlist / Holdings items | `SparklineChart` | 32px | `TimeSeriesPoint[]` | None |

---

## 8. Design Tokens → Chart Elements

| Element | Dark Theme Token | Light Theme Token | OLED Theme Token |
|:--------|:-----------------|:------------------|:-----------------|
| Line stroke | `colors.accent` | `colors.accent` | `colors.accent` |
| Area fill gradient (top) | `colors.accentTintStrong` | `colors.accentTintStrong` | `colors.accentTintStrong` |
| Area fill gradient (bottom) | `transparent` | `transparent` | `transparent` |
| Grid lines | `colors.separator` | `colors.separator` | `colors.separator` |
| Axis text | `colors.tertiaryLabel` | `colors.tertiaryLabel` | `colors.tertiaryLabel` |
| Crosshair line | `colors.secondaryLabel` | `colors.secondaryLabel` | `colors.secondaryLabel` |
| Crosshair dot | `colors.accent` | `colors.accent` | `colors.accent` |
| Tooltip background | `colors.floatingBackground` | `colors.floatingBackground` | `colors.floatingBackground` |
| Tooltip text | `colors.label` | `colors.label` | `colors.label` |
| Gain candle | `colors.gain` | `colors.gain` | `colors.gain` |
| Loss candle | `colors.loss` | `colors.loss` | `colors.loss` |
| Volume bar | `colors.secondaryLabel @ 30%` | `colors.secondaryLabel @ 30%` | `colors.secondaryLabel @ 30%` |
| Payoff gain zone | `colors.gainSoft` | `colors.gainSoft` | `colors.gainSoft` |
| Payoff loss zone | `colors.lossSoft` | `colors.lossSoft` | `colors.lossSoft` |
| Breakeven line | `colors.warn` | `colors.warn` | `colors.warn` |

---

## 9. Migration Plan

| Action | File | Reason |
|:-------|:-----|:-------|
| **DELETE** | `src/components/primitives/Candlestickchart.tsx` | Empty placeholder, never implemented |
| **DELETE** | `src/components/primitives/Linegraph.tsx` | Empty shell, no actual chart logic |
| **DELETE** | `src/components/composites/InteractivePriceChart.tsx` | Broken wrapper around non-existent chart lib |
| **REPLACE** | `src/components/composites/InteractiveChart.tsx` → `LineChart` / `CandlestickChart` | Raw SVG implementation → Skia GPU charts |
| **REPLACE** | `src/components/composites/PerformanceChart.tsx` → `LineChart` wrapper | Keep period selector UI, replace SVG internals |
| **REPLACE** | `src/components/composites/PayoffChart.tsx` → `PayoffDiagram` | Single-leg only → multi-leg Skia implementation |
| **KEEP** | `src/components/composites/ShareableChart.tsx` | Chart-agnostic wrapper (screenshot + share logic) |

---

## 10. Phased Delivery

| Phase | Scope | Depends On | Unlocks |
|:------|:------|:-----------|:--------|
| **Phase 1** | Core utilities + `LineChart` + `SparklineChart` | None | Portfolio, Watchlist, Share Cards, Demo Mode |
| **Phase 2** | `CandlestickChart` + `VolumeBarGroup` | Phase 1 | Market Data screen (advanced mode) |
| **Phase 3** | `PayoffDiagram` + `EquityCurve` + `BarChart` | Phase 1 | Options Trading, Strategy Builder, Backtesting |
| **Phase 4** | Technical Indicators + `AllocationDonut` | Phase 2 | Advanced Market Data, Portfolio composition |
