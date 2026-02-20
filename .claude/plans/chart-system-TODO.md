# Chart System — Implementation Plan

> Reference: `docs/05_Chart_System.md`
> Project: `/Users/drewskii/Desktop/agrx-1.3`

---

## Phase 1: Core + Line Chart + Sparkline

### 1.1 Setup

- [ ] Install `@shopify/react-native-skia` and `d3-scale` (`npx expo install @shopify/react-native-skia d3-scale @types/d3-scale`)
- [ ] Create directory structure: `src/components/charts/{core,primitives,composites}`
- [ ] Add Skia config plugin to `app.json` (`"plugins": ["@shopify/react-native-skia"]`)
- [ ] Verify Skia renders a basic `<Canvas>` on iOS simulator + Android emulator

### 1.2 Core Utilities

- [ ] `src/components/charts/core/chartTypes.ts` — All TypeScript interfaces: `TimeSeriesPoint`, `OHLCVPoint`, `PayoffLeg`, `PayoffConfig`, `AllocationSlice`, `EquityCurvePoint`, `ChartThemeConfig`, `ChartOverlay`, `ChartSubPane`, `BarDataPoint`
- [ ] `src/components/charts/core/ChartCanvas.tsx` — Skia `<Canvas>` wrapped in `GestureDetector`. Accepts `width`/`height`/`children`. Handles `onLayout` for responsive sizing. Exports `ChartDimensionsContext` with `{ width, height, padding }`.
- [ ] `src/components/charts/core/useChartScales.ts` — Returns `{ xScale, yScale }` from `d3-scaleTime` + `d3-scaleLinear`. Auto-computes domain from data with configurable Y-axis padding (default 5%). Memoized on data reference + dimensions.
- [ ] `src/components/charts/core/usePathBuilder.ts` — Takes `TimeSeriesPoint[]` + scales, returns Skia `Path` built with `cubicTo()` for smooth curves. Also builds closed gradient path (line → bottom-right → bottom-left). Memoized. Handles pixel-ratio downsampling for 1000+ points.
- [ ] `src/components/charts/core/useChartGesture.ts` — Returns `Gesture.Pan()` config + Reanimated shared values `(fingerX, fingerY, isActive)`. Long-press (200ms) to activate crosshair. Triggers `expo-haptics` impactLight on activation.
- [ ] `src/components/charts/core/useCrosshair.ts` — Takes `fingerX` + path commands, returns `{ cx, cy, dataIndex, dataPoint }` via `getYForX` cubic solver. Must be worklet-compatible (runs on UI thread).

### 1.3 Chart Primitives

- [ ] `src/components/charts/primitives/ChartPath.tsx` — Renders Skia `<Path>` with stroke + optional `<LinearGradient>` area fill below. Accepts `path` (Skia Path or shared value for animation), `strokeColor`, `strokeWidth`, `fillGradient?: { top: string; bottom: string }`.
- [ ] `src/components/charts/primitives/ChartGrid.tsx` — Horizontal grid lines at Y-axis tick marks using Skia `<Line>`. Price labels on right edge using Skia `<Text>` with `useFont(Inter_500Medium)`. Accepts `yScale`, `width`, `tickCount`.
- [ ] `src/components/charts/primitives/ChartAxis.tsx` — X-axis date/time labels at evenly spaced intervals. Uses Skia `<Text>`. Accepts `xScale`, `height`, `tickCount`, `formatLabel: (timestamp: number) => string`.
- [ ] `src/components/charts/primitives/ChartCrosshair.tsx` — Vertical `<Line>` + selection `<Circle>` (6px radius, accent fill) + price/date tooltip (`<RoundedRect>` + `<Text>`). Driven by shared values from `useCrosshair`. Accepts `cx`, `cy`, `isActive`, `dataPoint`, `chartHeight`.

### 1.4 Chart Composites

- [ ] `src/components/charts/composites/LineChart.tsx` — Full interactive line chart. Composes: `ChartCanvas` + `ChartGrid` + `ChartPath` (with gradient) + `ChartAxis` + `ChartCrosshair`. Props: `data: TimeSeriesPoint[]`, `height: number`, `showGrid?: boolean`, `showAxis?: boolean`, `showCrosshair?: boolean`, `lineColor?: string`, `fillGradient?: { top: string; bottom: string }`. Handles gain/loss dynamic coloring (compares `data[0].value` to `data[data.length-1].value`).
- [ ] `src/components/charts/composites/SparklineChart.tsx` — Minimal: `ChartCanvas` + `ChartPath` only. Props: `data: TimeSeriesPoint[]`, `height?: number` (default 48), `color?: string`. No grid, no axis, no crosshair. Line only (1.5px stroke). Gain/loss auto-color.

### 1.5 Integration

- [ ] Refactor `src/components/composites/PerformanceChart.tsx` to use new `LineChart` internally — keep its period selector UI, replace SVG guts with `<LineChart data={...} height={220} />`
- [ ] Add `SparklineChart` to `src/components/composites/ShareCardTemplate.tsx` — replace placeholder dots with `<SparklineChart data={...} height={48} />`
- [ ] Add `SparklineChart` to watchlist items in `app/(tabs)/index.tsx` — inline `<SparklineChart data={...} height={32} />` in each list row
- [ ] Delete `src/components/primitives/Candlestickchart.tsx` (empty placeholder)
- [ ] Delete `src/components/primitives/Linegraph.tsx` (empty shell)
- [ ] Delete `src/components/composites/InteractivePriceChart.tsx` (broken wrapper)

### 1.6 Validate

- [ ] Verify `LineChart` renders correctly in `PortfolioScreenLayout` (dark theme)
- [ ] Verify `LineChart` renders correctly in `PortfolioScreenLayout` (light theme)
- [ ] Verify `LineChart` renders correctly in `PortfolioScreenLayout` (oled theme)
- [ ] Verify crosshair scrub works with haptic feedback
- [ ] Verify `SparklineChart` renders inline in list items without layout jank
- [ ] Verify dataset transition animation on period change (< 300ms)
- [ ] Verify gain/loss dynamic coloring switches correctly
- [ ] Run TypeScript build — zero errors (`npx tsc --noEmit`)

---

## Phase 2: Candlestick + Volume

### 2.1 Primitives

- [ ] `src/components/charts/primitives/CandlestickGroup.tsx` — Maps `OHLCVPoint[]` to Skia `<Rect>` (bodies) + `<Line>` (wicks). Green/hollow for gain candles (`close > open`), red/filled for loss (`close < open`). Body width: `(availableWidth / pointCount) * 0.7`. Accepts `data: OHLCVPoint[]`, `xScale`, `yScale`, `gainColor`, `lossColor`.
- [ ] `src/components/charts/primitives/VolumeBarGroup.tsx` — Maps `OHLCVPoint[]` to Skia `<Rect>` bars. Height proportional to volume (own Y-scale). Color matches candle direction. Accepts `data: OHLCVPoint[]`, `xScale`, `volumeScale`, `height` (25% of total), `gainColor`, `lossColor`.

### 2.2 Composite

- [ ] `src/components/charts/composites/CandlestickChart.tsx` — Composes: `ChartCanvas` + `ChartGrid` + `CandlestickGroup` + `VolumeBarGroup` (below main, 25% height) + `ChartAxis` + `ChartCrosshair` (shows O/H/L/C/V in tooltip). Props: `data: OHLCVPoint[]`, `height: number`, `showVolume?: boolean`, `overlays?: ChartOverlay[]`, `subPanes?: ChartSubPane[]`.

### 2.3 Integration

- [ ] Replace `InteractiveChart` candlestick mode in `MarketDataScreenLayout` with `CandlestickChart`
- [ ] Replace `InteractiveChart` line mode in `MarketDataScreenLayout` with `LineChart`
- [ ] Wire chart type toggle (line/candle) to switch between `LineChart` and `CandlestickChart` via state
- [ ] Prepare `IndicatorSelector` state management in `src/stores/useChartStore.ts` — store selected indicators array, pass to chart (rendering deferred to Phase 4)

### 2.4 Validate

- [ ] Verify `CandlestickChart` renders OHLC correctly (gain = hollow green, loss = filled red)
- [ ] Verify volume bars align with candles and scale correctly
- [ ] Verify crosshair shows O/H/L/C/V values in tooltip
- [ ] Verify chart type toggle transitions smoothly (line ↔ candle)
- [ ] Verify all 3 themes render correctly
- [ ] Run TypeScript build — zero errors

---

## Phase 3: Specialized Charts

### 3.1 Payoff Diagram

- [ ] `src/components/charts/composites/PayoffDiagram.tsx` — Multi-leg payoff chart. Computes composite P&L by iterating price range (currentPrice ±30%, 200 sample points) and summing each leg's payoff. Renders: gain zone (green `<Path>` fill above zero), loss zone (red `<Path>` fill below zero), breakeven vertical dashed `<Line>`s with price labels, max profit/loss labels at extremes, current price vertical solid `<Line>` with dot marker. Props: `config: PayoffConfig`, `height: number`.

### 3.2 Equity Curve

- [ ] `src/components/charts/composites/EquityCurve.tsx` — Line chart variant. Equity line on top (`accent` stroke). Drawdown periods filled with `lossSoft` between peak equity watermark line and actual equity line. Max drawdown marker (dot + percentage label). Crosshair shows equity + drawdown %. Props: `data: EquityCurvePoint[]`, `height: number`.

### 3.3 Bar Chart

- [ ] `src/components/charts/composites/BarChart.tsx` — Vertical `<Rect>` bars with rounded top corners (`radii.xs`). X-axis category labels below, Y-axis value labels on left. Optional grouped mode (`grouped?: boolean`). Entry animation: bars grow from baseline using `useSharedValue` + `withTiming`. Props: `data: BarDataPoint[]`, `height: number`, `grouped?: boolean`.

### 3.4 Integration

- [ ] Replace `PayoffChart` in `OptionsChainLayout` with `PayoffDiagram`
- [ ] Replace `PayoffChart` in `TradeExecutionSheetLayout` with `PayoffDiagram`
- [ ] Replace `PayoffChart` in `StrategyBuilderLayout` with `PayoffDiagram` — wire multi-leg `PayoffConfig` from strategy state
- [ ] Fix `StrategyBuilderLayout` to pass proper multi-leg `PayoffConfig` instead of averaged single-leg
- [ ] Add `EquityCurve` to `BacktestResultDisplay`
- [ ] Delete `src/components/composites/PayoffChart.tsx` (replaced by `PayoffDiagram`)

### 3.5 Validate

- [ ] Verify multi-leg payoff renders correctly — test: bull call spread (2 legs)
- [ ] Verify multi-leg payoff renders correctly — test: iron condor (4 legs)
- [ ] Verify breakeven markers and max P/L labels position correctly
- [ ] Verify equity curve drawdown shading renders between peak and actual
- [ ] Verify bar chart entry animation
- [ ] Verify all 3 themes render correctly
- [ ] Run TypeScript build — zero errors

---

## Phase 4: Indicators + Allocation

### 4.1 Indicator Math

- [ ] `src/components/charts/core/indicators.ts` — Pure functions, all return `TimeSeriesPoint[]`:
  - `sma(data: TimeSeriesPoint[], period: number)`
  - `ema(data: TimeSeriesPoint[], period: number)`
  - `bollingerBands(data: TimeSeriesPoint[], period: number, stdDev: number)` → returns `{ upper: TimeSeriesPoint[]; middle: TimeSeriesPoint[]; lower: TimeSeriesPoint[] }`
  - `rsi(data: TimeSeriesPoint[], period: number)`
  - `macd(data: TimeSeriesPoint[], fast: number, slow: number, signal: number)` → returns `{ macd: TimeSeriesPoint[]; signal: TimeSeriesPoint[]; histogram: TimeSeriesPoint[] }`

### 4.2 Overlay System

- [ ] Add overlay rendering to `CandlestickChart` — accepts `overlays: ChartOverlay[]` prop. Renders each as an additional `ChartPath` on the main canvas sharing the same Y-scale.
- [ ] Add sub-pane rendering to `CandlestickChart` — accepts `subPanes: ChartSubPane[]` prop. Renders below main chart area. Each sub-pane has own Y-axis scale + `ChartGrid` + `ChartPath`. RSI panes include horizontal reference `<Line>`s at 30 and 70.

### 4.3 Allocation Donut

- [ ] `src/components/charts/composites/AllocationDonut.tsx` — Ring chart using Skia `<Path>` arcs. Inner radius = 60% of outer. Labels positioned outside ring with leader lines (`<Line>` from arc midpoint to label). Tap segment to highlight (scale up via `withTiming` + show percentage in center `<Text>`). Entry animation: arcs draw sequentially using `useDerivedValue` + progress shared value. Props: `data: AllocationSlice[]`, `size: number`.

### 4.4 Integration

- [ ] Wire `IndicatorSelector` toggles in `MarketDataScreenLayout` to compute indicator data via `indicators.ts` and pass as `overlays`/`subPanes` to `CandlestickChart`
- [ ] Add `AllocationDonut` to `PortfolioScreenLayout` — portfolio composition breakdown by sector/asset type
- [ ] Delete `src/components/composites/InteractiveChart.tsx` (fully replaced by `LineChart` + `CandlestickChart`)

### 4.5 Validate

- [ ] Verify SMA overlay renders correctly on candlestick chart (20-period)
- [ ] Verify EMA overlay renders correctly on candlestick chart (50-period)
- [ ] Verify Bollinger Bands render as 3 overlay paths (upper, middle, lower)
- [ ] Verify RSI sub-pane renders below main chart with reference lines at 30/70
- [ ] Verify MACD sub-pane renders with signal line + histogram bars
- [ ] Verify `AllocationDonut` renders and responds to segment taps
- [ ] Verify all 3 themes render correctly across all chart types
- [ ] Full TypeScript build clean (`npx tsc --noEmit`)
- [ ] No console warnings related to Skia or Reanimated
