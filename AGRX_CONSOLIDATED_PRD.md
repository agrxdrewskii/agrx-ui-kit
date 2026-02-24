# AGRX Consolidated Product Requirements Document

**Version:** 1.0
**Date:** 2026-02-23
**Project:** AGRX — Mobile Trading Application

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Technology Stack](#2-technology-stack)
3. [Design System](#3-design-system)
4. [Data Models](#4-data-models)
5. [Feature Specifications](#5-feature-specifications)
6. [Chart System](#6-chart-system)
7. [Build Order](#7-build-order)

---

## 1. Project Overview

### 1.1 Vision

AGRX is a high-performance, visually refined mobile trading application for iOS and Android targeting the Greek market. The app adheres to an **iOS Native Pro** design philosophy, prioritizing clarity, deference to content, and a premium, tech-focused aesthetic inspired by Apple's Human Interface Guidelines and the Treva Finance design language.

### 1.2 Core Value Proposition

- **Spot, Options, and Futures Trading:** Full derivatives trading on FTSE/ATHEX 25 Index
- **Gamification & Social Features:** Leaderboards, challenges, achievements, and community feed
- **Dual Mode Interface:** Simple mode for beginners, Advanced mode for experienced traders
- **Demo Mode:** Risk-free practice trading
- **Real-Time Market Data:** Sub-100ms latency via WebSocket

### 1.3 Target Market

- Greek retail traders and investors
- Users aged 18-45 interested in financial markets
- Both novice traders (Simple mode) and experienced traders (Advanced mode)

---

## 2. Technology Stack

| Category | Technology | Version |
|----------|------------|---------|
| **Framework** | React Native (Fabric) | >= 0.81.0 |
| **Build/SDK** | Expo SDK | 54+ |
| **Navigation** | Expo Router | v6 |
| **Styling** | Unistyles | 3.0 |
| **UI Primitives** | `rn-primitives` | latest |
| **State (Client)** | Zustand | ~5.0 |
| **State (Server)** | TanStack Query | ~5.90 |
| **Animation** | Reanimated | ~4.2 |
| **Charts** | `@shopify/react-native-skia` | latest |
| **Charts (Scales)** | `d3-scale` | latest |
| **Gestures** | react-native-gesture-handler | ~2.30 |
| **Sheets** | `@gorhom/bottom-sheet` | ~5.2 |
| **Storage** | react-native-mmkv | ~4.1 |

### 2.1 Project Structure

```
agrx/
├── app/              # Expo Router file-based routing
├── src/
│   ├── components/   # UI components (primitives, composites, layouts)
│   ├── hooks/        # Shared custom hooks
│   ├── stores/       # Zustand stores & TanStack Query hooks
│   ├── services/     # API clients, WebSocket managers
│   ├── theme/        # Unistyles configuration and tokens
│   └── models/       # TypeScript interfaces
└── assets/
```

---

## 3. Design System

### 3.1 Core Aesthetic: Refined Glassmorphism

| Principle | Implementation |
|-----------|----------------|
| **Vibrant & Modern** | Bright Azure gradient accent for key interactive elements |
| **Depth via Glassmorphism** | Layered, semi-transparent blurred surfaces |
| **Clarity & Hierarchy** | Generous spacing, strong typographic scale |
| **Floating Navigation** | Pill-shaped, floating tab bar at bottom |

### 3.2 Theme Tokens

#### Spacing (4pt Grid)

```typescript
spacing: {
  // Sub-grid
  px: 1, p0_5: 2,
  // 4pt grid
  p1: 4, p2: 8, p3: 12, p4: 16,
  p5: 20, p6: 24, p7: 28, p8: 32,
  p9: 36, p10: 40, p12: 48, p16: 64,
  // Semantic aliases
  screenPx: 20, cardPadding: 16, sectionGap: 32,
  componentGap: 12, listItemPy: 12
}
```

#### Typography

| Font | Usage |
|------|-------|
| **Inter** | UI text, Greek + Latin, 5 weights |
| **JetBrains Mono** | Financial data, Greek + Latin, 3 weights |

#### Radii

```typescript
radii: {
  xs: 4,   // Badges, tags
  sm: 8,   // Chips, inputs
  md: 12,  // Buttons, cards
  lg: 16,  // Large cards, modals
  xl: 24,  // Bottom sheets
  full: 9999
}
```

### 3.3 Color System

| Category | Token Purpose |
|----------|--------------|
| **Accent** | CTAs, navigation, selection (Azure: `#06B2FE`) |
| **Primary** | Feedback only: focus rings, active toggles (Cyan) |
| **Gain** | Buy, success, positive P&L (Green) |
| **Loss** | Sell, destructive, negative P&L (Red) |
| **Warn** | Warnings, caution (Amber) |
| **Glassmorphism** | `cardSurface`, `heroSurface`, `navSurface` |

### 3.4 Component Hierarchy

```
src/components/
├── primitives/      # Tier 0: atoms (Text, Button, Card, Input)
├── composites/      # Tier 1: molecules (ThemeSelector, Chart)
└── layouts/         # Tier 2: page layouts
```

### 3.5 The 5 Laws of AGRX UI

1. **StyleSheet from `react-native-unistyles`** — never from `react-native`
2. **Use only valid tokens** — all colors, spacing, radii from theme
3. **Memoize and stabilize** — `memo` for components, `useCallback` for callbacks
4. **Accessibility is mandatory** — `accessibilityLabel` and `accessibilityRole` on all interactive elements
5. **Use FlashList** — all vertical lists use `@shopify/flash-list`

---

## 4. Data Models

### 4.1 User & Account

```typescript
interface User {
  id: string;
  email: string;
  name: string;
  username: string;
  avatarUrl?: string;
  kycStatus: 'verified' | 'pending' | 'rejected' | 'none';
  createdAt: string;
}

interface Account {
  id: string;
  userId: string;
  balance: number;
  currency: 'EUR';
  portfolioValue: number;
  buyingPower: number;
  totalPnl: number;
  dailyPnl: number;
}
```

### 4.2 Trading Assets

```typescript
interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  marketCap: number;
  volume: number;
}

interface StockPosition {
  asset: Stock;
  quantity: number;
  averagePrice: number;
  currentValue: number;
  unrealizedPL: number;
  unrealizedPLPercent: number;
}

interface Order {
  id: string;
  asset: Stock;
  type: 'market' | 'limit' | 'stop';
  side: 'buy' | 'sell';
  quantity: number;
  limitPrice?: number;
  stopPrice?: number;
  status: 'filled' | 'pending' | 'cancelled' | 'failed';
  filledQuantity?: number;
  filledPrice?: number;
  createdAt: string;
}
```

### 4.3 Derivatives

```typescript
interface OptionContract {
  id: string;
  underlyingSymbol: string;
  strikePrice: number;
  expirationDate: string;
  type: 'call' | 'put';
  bid: number;
  ask: number;
  last: number;
  volume: number;
  openInterest: number;
  iv: number;
  greeks: {
    delta: number;
    gamma: number;
    theta: number;
    vega: number;
  };
}

interface FuturesContract {
  id: string;
  symbol: string;
  name: string;
  price: number;
  expiry: string;
  tickSize: number;
  multiplier: number;
  marginRequired: number;
}
```

### 4.4 Gamification

```typescript
interface Achievement {
  id: string;
  name: string;
  description: string;
  unlocked: boolean;
  unlockedAt?: string;
  icon: string;
}

interface LeaderboardEntry {
  user: Pick<User, 'id' | 'username' | 'avatarUrl'>;
  rank: number;
  value: number;
  isCurrentUser: boolean;
}

interface CommunityPost {
  id: string;
  author: Pick<User, 'id' | 'username' | 'avatarUrl'>;
  content: string;
  taggedSymbol?: string;
  likes: number;
  comments: number;
  createdAt: string;
  isLikedByCurrentUser: boolean;
}
```

---

## 5. Feature Specifications

### 5.1 P0 Foundation

#### 01 — Account Management & Onboarding

**User Stories:**
- Register in under 60 seconds with single-field-per-screen flow
- Verify identity with Greek ID (KYC)
- Deposit funds via bank, card, or mobile payment (min €5)
- Enable 2FA (TOTP or SMS)
- Guided onboarding for demo/live and simple/advanced selection
- Choose theme (light, dark, OLED) and language (Greek/English)

**Components:** `OnboardingScreenLayout`, `SettingsScreenLayout`, `SingleFieldLayout`, `FormField`, `LanguageSelector`, `ThemeSelector`

---

#### 02 — Design System & Theming

**Components:** Theme tokens, Unistyles configuration, all Tier 0 primitives

---

#### 03 — Simple/Advanced Mode Toggle

**User Stories:**
- Switch between simplified and full-featured interface
- Simple mode hides jargon and advanced data
- Advanced mode shows full order book, Greeks, technical indicators

---

### 5.2 P0 Core Trading

#### 04 — Market Data & Charts

**User Stories:**
- See real-time prices (<100ms latency)
- Interact with touch-optimized charts (pan, zoom, crosshair)
- Select chart types (Line, Candlestick)
- Overlay technical indicators (MA, RSI, MACD)
- Switch timeframes (1D, 1W, 1M, 1Y)
- Share chart as image with watermark

**Components:** `PriceTicker`, `Chart`, `TimeframeSelector`, `IndicatorSelector`, `ShareableChart`, `MarketDataScreenLayout`

---

#### 05 — Stock Trading (Spot)

**User Stories:**
- Buy fractional shares from €1
- Execute market orders with swipe-to-confirm
- Place limit and stop-loss orders
- Set up recurring investments
- View real-time order book (Level 2 in Advanced)
- Track order status and history

**Components:** `SwipeToConfirmButton`, `QuickAmountSelector`, `OrderTypeSelector`, `PriceInput`, `OrderBook`, `TradeExecutionSheet`, `OrderHistoryScreen`

**Quick Amounts:** €1, €5, €10, €25, €50, €100

---

#### 06 — Options Trading

**User Stories:**
- Trade FTSE/ATHEX 25 Index Options
- View T-shaped options chain (Calls/Strikes/Puts)
- See bid, ask, IV, volume, OI, and Greeks per contract
- Quick trade from bottom sheet with payoff chart
- Toggle Simple mode ("Bet index goes up") vs Advanced mode

**Options Chain Data:**
- Bid, Ask, Last, Volume, Open Interest, IV
- Greeks: Delta, Gamma, Theta, Vega
- ITM/OTM visual distinction
- Green for calls, red for puts

**Components:** `OptionsChainRow`, `ExpirationPill`, `PayoffChart`, `GreeksDisplay`, `OptionsTabLayout`, `OptionsChainLayout`, `TradeExecutionSheetLayout`

---

#### 07 — Futures Trading

**User Stories:**
- Trade index futures contracts
- View margin requirements and liquidation prices
- Manage leverage

---

#### 08 — Portfolio Management

**User Stories:**
- See real-time portfolio value and P&L
- View holdings with cost basis and gain/loss
- Track options positions with Greeks and DTE
- Monitor futures margin and liquidation prices
- View performance chart over time periods
- Track received dividends
- See copy trading positions in dedicated tab
- Export transaction history

**Tabs:** All, Stocks, Options, Futures, Copied

**Components:** `PortfolioValueSummary`, `HoldingsListItem`, `OptionsPositionListItem`, `FuturesPositionListItem`, `PerformanceChart`, `PortfolioScreenLayout`

---

### 5.3 P0 Engagement

#### 09 — Demo Mode

**User Stories:**
- Practice trading with virtual money
- Experience all features without real money risk
- Switch to live account when ready

---

#### 10 — Gamification System

**User Stories:**
- See rank on leaderboards (weekly/monthly)
- Compete in categories: Top Gainers, Most Active, Best Streak, Top Options
- Complete daily challenges for €1-€5 rewards
- Unlock achievement badges
- Track daily activity streak with flame icon
- Level up through XP

**Components:** `LeaderboardRow`, `ChallengeCard`, `AchievementBadge`, `StreakCounter`, `LeaderboardScreenLayout`, `ProfileGamificationSection`

---

#### 11 — P&L Share Cards

**User Stories:**
- Share winning trades as visual cards
- Include performance chart and key metrics
- AGRX watermark branding

---

#### 12 — Community Feed

**User Stories:**
- See posts from other traders
- Tag symbols in posts (e.g., $OPAP)
- Like and comment on posts
- Share own trades to feed

---

#### 13 — Live Market Events

**User Stories:**
- Get notified about market-moving events
- See live commentary during trading hours
- Track economic calendar

---

### 5.4 P0 Growth

#### 14 — Referral Program

**User Stories:**
- Refer friends and earn rewards
- Track referral status and earnings

---

#### 15 — Responsible Trading

**User Stories:**
- Set trading limits and reminders
- Access responsible gambling resources
- Self-exclusion options

---

#### 16 — Notification System

**User Stories:**
- Receive price alerts
- Get order execution notifications
- Challenge and achievement notifications
- Market news and events

---

### 5.5 P1 Post-Launch

#### 17 — Copy Trading
#### 18 — Learn & Earn
#### 19 — Curated Portfolios
#### 20 — Competitions

---

### 5.6 EVO Evolution

#### 21 — Options Strategy Builder
#### 22 — Trading Ladder
#### 23 — Research Center
#### 24 — API Integrations

---

## 6. Chart System

### 6.1 Overview

AGRX uses a **custom charting system** built entirely on `@shopify/react-native-skia` and `d3-scale`. No third-party chart libraries. All rendering is GPU-accelerated via Skia's Metal/OpenGL backend, targeting 60fps with 1000+ data points.

### 6.2 Chart Types

| Type | Description | Priority |
|------|-------------|----------|
| **Line/Area** | Time-series with gradient fill, dynamic gain/loss coloring | P0 |
| **Candlestick** | OHLC with volume bars | P0 |
| **Sparkline** | Minimal 32-48px line, no axes | P0 |
| **Payoff Diagram** | Multi-leg options payoff with breakeven markers | P0 |
| **Equity Curve** | Line with drawdown shading | P1 |
| **Bar Chart** | Vertical bars with optional grouping | P1 |
| **Allocation Donut** | Ring chart with outside labels | P1 |
| **Technical Indicators** | SMA, EMA, Bollinger, RSI, MACD overlays/sub-panes | EVO |

### 6.3 Chart Interfaces

```typescript
interface TimeSeriesPoint {
  timestamp: number;  // Unix ms
  value: number;
}

interface OHLCVPoint {
  timestamp: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

interface PayoffLeg {
  type: 'call' | 'put';
  strike: number;
  premium: number;
  quantity: number;
  position: 'long' | 'short';
}

interface PayoffConfig {
  legs: PayoffLeg[];
  currentPrice: number;
}
```

### 6.4 Performance Requirements

| Metric | Target |
|--------|--------|
| Frame rate | 60fps with 1000+ points |
| Gesture response | < 16ms |
| Dataset transition | < 300ms animated |
| Theme support | Dark, Light, OLED (no hardcoded colors) |

---

## 7. Build Order

Features **must** be implemented in this dependency-driven sequence:

| # | Feature | Category |
|---|---------|----------|
| 01 | Account Management & Onboarding | Foundation |
| 02 | Design System & Theming | Foundation |
| 03 | Simple/Advanced Mode Toggle | Foundation |
| 04 | Market Data & Charts | Core Trading |
| 05 | Stock Trading (Spot) | Core Trading |
| 06 | Options Trading | Core Trading |
| 07 | Futures Trading | Core Trading |
| 08 | Portfolio Management | Core Trading |
| 09 | Demo Mode | Engagement |
| 10 | Gamification System | Engagement |
| 11 | P&L Share Cards | Engagement |
| 12 | Community Feed | Engagement |
| 13 | Live Market Events | Engagement |
| 14 | Referral Program | Growth |
| 15 | Responsible Trading | Growth |
| 16 | Notification System | Growth |
| 17 | Copy Trading | Post-Launch |
| 18 | Learn & Earn | Post-Launch |
| 19 | Curated Portfolios | Post-Launch |
| 20 | Competitions | Post-Launch |
| 21 | Options Strategy Builder | Evolution |
| 22 | Trading Ladder | Evolution |
| 23 | Research Center | Evolution |
| 24 | API Integrations | Evolution |

---

## Appendix A: Styling Rules (Critical)

### Unistyles 3.0 — The Law

```typescript
// ALWAYS import from react-native-unistyles
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

// ALWAYS use callback to access theme tokens
const styles = StyleSheet.create(theme => ({
  container: {
    backgroundColor: theme.colors.background,
    padding: theme.spacing.p4,
  },
}));

// ALWAYS use useUnistyles for theme tokens in logic
export function MyComponent() {
  const { theme } = useUnistyles();
  return <Icon color={theme.colors.label} />;
}
```

### Forbidden APIs

- `createStyleSheet` (legacy v2)
- `useStyles` (legacy v2)
- `useTheme` (doesn't exist)
- `StyleSheet` from `react-native`
- `onTouchEnd` on `<View>` (use `<Pressable>`)
- Hardcoded colors (always use `theme.colors.*`)
- `@/src/components` (use `@/components`)

---

## Appendix B: Component Import Paths

- Inside `src/components/`: use relative paths (`../primitives`)
- Inside `app/`: use absolute paths (`@/components/layouts`)

---

## Appendix C: Accessibility Requirements

All interactive elements must have:
- `accessibilityLabel` — Descriptive label
- `accessibilityRole` — Button, switch, header, etc.
- `accessibilityState` — For disabled, checked, selected states

---

*End of Consolidated PRD*
