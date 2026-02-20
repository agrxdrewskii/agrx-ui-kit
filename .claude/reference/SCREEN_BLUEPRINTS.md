# AGRX Screen Blueprints

This document provides high-level blueprints for the primary screens in the AGRX application. Use these as a guide for composing layouts and components for each feature.

---

## 1. Onboarding & Registration

-   **Layout:** `SingleFieldLayout`
-   **Composites:** `FormField`, `Button`
-   **Flow:** A series of screens, each asking for one piece of information (email, password, etc.), with a progress bar at the top.

---

## 2. Home / Dashboard (Feature 03)

-   **Layout:** `ThemedScreenLayout` (scrollable)
-   **Composites:**
    -   `PortfolioValueSummary` (at the top)
    -   `PerformanceChart` (showing user's portfolio performance)
    -   `Watchlist` (a list of `StockCard` components)
    -   `NewsFeed` (a list of `NewsCard` components)

---

## 3. Stock/Asset Detail (Feature 04)

-   **Layout:** `ThemedScreenLayout` (scrollable)
-   **Composites:**
    -   `PriceTicker` (at the top with symbol, name, price, change)
    -   `InteractiveChart` (the main focus of the screen)
    -   `TimeframeSelector` (for the chart: 1D, 1W, 1M, 1Y, ALL)
    -   `OrderEntryForm` (for placing trades)
    -   `AssetDetails` (market cap, volume, P/E ratio, etc.)

---

## 4. Portfolio (Feature 08)

-   **Layout:** `PortfolioScreenLayout`
-   **Composites:**
    -   `PortfolioValueSummary`
    -   `PerformanceChart`
    -   `HeaderWithTabs` to switch between Stocks, Options, Futures
    -   `HoldingsListItem`, `OptionsPositionListItem`, `FuturesPositionListItem` in a `ScrollView`.

---

## 5. Settings (Feature 02)

-   **Layout:** `SettingsScreenLayout`
-   **Composites:**
    -   `SettingsRow` (for navigation to sub-screens like Profile, Security)
    -   `ThemeSelector`
    -   `LanguageSelector`
    -   `ModeAwareLabel` for the Simple/Advanced mode toggle.

---

## 6. Trade (Feature 05)

-   **Layout:** `ThemedScreenLayout`
-   **Composites:**
    -   `TradingInterface` which contains:
        -   `SimpleTradingView` or `AdvancedTradingView` based on `useModeStore`
        -   `PriceTicker`
        -   `OrderForm`
