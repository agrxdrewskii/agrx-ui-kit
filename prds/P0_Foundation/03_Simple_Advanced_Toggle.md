# PRD: 03_Simple_Advanced_Toggle

## 1. Overview
A core feature of the AGRX platform, the Simple/Advanced toggle allows users to switch between two distinct interface modes. **Simple Mode** is designed for beginners, using zero-jargon language and a streamlined UI to make trading accessible and less intimidating, akin to a gambling app's simplicity. **Advanced Mode** caters to experienced traders, providing a full suite of professional tools, including detailed financial terminology, all available order types, and comprehensive charting with Greek values for options. This dual-mode approach is critical for AGRX's strategy to attract a wide spectrum of users, from complete novices to seasoned professionals, by offering a tailored experience for each.

## 2. User Stories
- As a **New User**, I want to see a simplified interface with clear, everyday language so that I can start trading without feeling overwhelmed by complex financial terms.
- As an **Experienced Trader**, I want to access advanced tools, full order types, and detailed data like Level 2 order books and option Greeks so that I can perform in-depth analysis and execute complex trades.
- As a **User exploring new instruments**, I want to switch to Simple Mode to understand the basics of options or futures before committing to a trade in the advanced interface.
- As a **Platform Administrator**, I want the toggle to be a global setting that persists across sessions and applies to all relevant sections of the app (Home, Trading, Options, Charts) to ensure a consistent user experience.

## 3. Scope
### In Scope
- A global toggle switch in the app's settings to select between "Simple" and "Advanced" modes.
- The user's selection will be persistent across sessions.
- The toggle will affect the terminology and UI complexity in the following areas:
    - **Language:** Jargon-free vs. professional terminology.
    - **Home Screen:** Simplified widgets vs. detailed market overview.
    - **Trading:** Pre-set amounts and market orders vs. all order types (limit, stop-loss).
    - **Options:** Plain language explanations ("Bet index goes up/down") vs. full options chain with all Greeks.
    - **Futures:** Simplified P&L and margin info vs. full contract specifications.
    - **Charts:** Basic line charts vs. candlestick charts with technical indicators.

### Out of Scope
- The toggle will not change the fundamental availability of asset classes (e.g., futures are still accessible in Simple Mode, just with a simplified interface).
- Per-section toggles; the setting is global for the entire application.
- Different color themes for each mode (themes are a separate, independent setting).

## 4. Functional Requirements

- **FR-1: Mode Selection and Persistence**
  - AC-1.1: The user must be able to select "Simple" or "Advanced" mode from a clearly labeled toggle in the app settings.
  - AC-1.2: The selected mode must be saved to the user's profile and persist across all subsequent sessions until changed.
  - AC-1.3: The app should default to "Simple" mode for all new users upon their first login.

- **FR-2: Interface Adaptation - Language**
  - AC-2.1: In Simple Mode, all UI text, labels, and descriptions must use plain, jargon-free language (e.g., "Bet index goes up" instead of "Buy Call Option").
  - AC-2.2: In Advanced Mode, all UI text must use standard, professional financial terminology.

- **FR-3: Interface Adaptation - Trading**
  - AC-3.1: In Simple Mode, the stock trading interface must feature pre-set order amounts (e.g., €10, €50, €100) and a simplified "market order" execution.
  - AC-3.2: In Advanced Mode, the trading interface must provide access to all supported order types, including limit and stop-loss orders, with inputs for price and duration.

- **FR-4: Interface Adaptation - Options & Futures**
  - AC-4.1: In Simple Mode, the options and futures interfaces must use simplified language and focus on the core concepts of direction and risk/reward.
  - AC-4.2: In Advanced Mode, the options chain must display all data points, including the full set of Greeks (Delta, Gamma, Theta, Vega), and the futures interface must show detailed contract specifications and margin tables.

- **FR-5: Interface Adaptation - Charts**
  - AC-5.1: In Simple Mode, charts should default to a simple line graph showing price movement over a selected time period.
  - AC-5.2: In Advanced Mode, charts must be full-featured candlestick charts with options for multiple timeframes and technical indicators.

## 5. Technical Implementation
See `CLAUDE.md` and `docs/02_Tech_Spec.md` for the complete implementation architecture.

## 6. Component Implementation
This section lists every component required to build this feature. Build them in order: Primitives -> Composites -> Layouts.

### Tier 0: Primitives
- **ToggleSwitch:** A standard switch component for mode selection.
- **Text:** A text component capable of rendering different content based on the mode.
- **Button:** A standard button, with text that changes based on the mode.
- **Card:** A container component whose content can be switched.
- **Input:** A standard input field.

### Tier 1: Composites
- **`ModeAwareLabel`:** A text label that displays different strings based on the global `useMode()` hook.
- **`TradingInterface`:** A component that renders either the `SimpleTradingView` or `AdvancedTradingView`.
- **`OptionsChain`:** A component that conditionally renders simplified rows or rows with full Greek data.
- **`Chart`:** A component that renders either a `SimpleLineChart` or an `AdvancedCandlestickChart`.

### Tier 2: Layouts
- **`SettingsScreenLayout`:** The layout for the settings page, containing the mode toggle.
- **`TradeScreenLayout`:** The main layout for the trading screen, which will host the `TradingInterface` composite.
- **`OptionsScreenLayout`:** The layout for the options tab, hosting the `OptionsChain`.
- **`FuturesScreenLayout`:** The layout for the futures tab.
- **`HomeScreenLayout`:** The layout for the home screen, which will display different widgets based on the selected mode.
