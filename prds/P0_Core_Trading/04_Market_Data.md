# PRD: 04_Market_Data

## 1. Overview
This document outlines the requirements for the Market Data & Charts feature of the AGRX platform. This feature is critical for providing users with real-time market information, enabling them to make informed trading decisions. It includes touch-optimized charts, technical indicators, and social sharing capabilities to enhance the user experience and engagement.

## 2. User Stories
- As a trader, I want to see real-time stock prices so that I can make timely buy and sell decisions.
- As a technical analyst, I want to use various chart indicators and timeframes to analyze market trends.
- As a mobile user, I want to interact with charts easily on my touch-screen device.
- As a social trader, I want to share my chart analysis with my friends and followers.

## 3. Scope
### In Scope
- Real-time (<100ms latency) price quotes for all supported assets.
- Interactive, touch-optimized charts for mobile devices.
- A selection of common technical indicators (e.g., MA, RSI, MACD).
- Multiple timeframes for chart analysis (e.g., 1D, 1W, 1M, 1Y).
- Ability to generate a shareable image of the chart with current indicators.

### Out of Scope
- Advanced charting features beyond basic technical indicators.
- Custom user-defined indicators.
- Real-time news feeds integrated directly into the chart view.
- Price alerts (covered in a separate PRD).

## 4. Functional Requirements
- **FR-1: Real-Time Price Ticker**
  - AC-1.1: The price ticker must update in real-time with a latency of less than 100ms.
  - AC-1.2: The ticker should display the current price, the day's change (in points and percentage), and a visual indicator for up/down movement.
- **FR-2: Interactive Charts**
  - AC-2.1: Charts must be responsive and allow for smooth panning and zooming on touch devices.
  - AC-2.2: Users can select from multiple chart types (e.g., Line, Candlestick).
  - AC-2.3: Users can overlay a set of pre-defined technical indicators on the chart.
  - AC-2.4: Users can switch between different timeframes (1D, 1W, 1M, 1Y, All).
- **FR-3: Chart Sharing**
  - AC-3.1: A 'Share' button must be present on the chart screen.
  - AC-3.2: Tapping the 'Share' button generates a clean screenshot of the current chart view, including any active indicators.
  - AC-3.3: The generated image must include the AGRX watermark and the asset's name.
  - AC-3.4: The user can share the image via standard mobile sharing options (e.g., WhatsApp, X, Instagram).

## 5. Technical Implementation
See `CLAUDE.md` and `docs/02_Tech_Spec.md` for the complete implementation architecture.

## 6. Component Implementation
This section lists every component required to build this feature. Build them in order: Primitives -> Composites -> Layouts.

### Tier 0: Primitives
- `Icon` (for share, settings, timeframe selection)
- `Text` (for prices, labels, and titles)
- `Button` (for timeframe selection)
- `Card` (to contain the chart and related info)

### Tier 1: Composites
- `PriceTicker` (displays live price and change)
- `Chart` (the main interactive chart component)
- `TimeframeSelector` (a group of buttons to switch timeframes)
- `IndicatorSelector` (a dropdown or modal to add/remove indicators)
- `ShareableChart` (the component that wraps the chart and generates the shareable image)

### Tier 2: Layouts
- `MarketDataScreenLayout` (the overall layout for the market data screen, combining the ticker, chart, and controls)
