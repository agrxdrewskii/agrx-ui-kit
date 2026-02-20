# PRD: 06_Options_Trading

## 1. Overview
Options Trading is a core feature of the AGRX platform, providing users with the ability to trade index options. This feature is designed to cater to both novice and experienced traders through a simplified, mobile-first interface with an optional advanced mode. By offering options trading on the FTSE/ATHEX 25 Index, AGRX aims to attract a wider range of investors, increase trading volume, and provide more sophisticated tools for risk management and speculation, positioning itself as a leading retail brokerage in the Greek market.

## 2. User Stories
- As a **Novice Trader**, I want to easily bet on the market direction (up or down) so that I can participate in options trading without needing to understand complex terminology.
- As an **Experienced Trader**, I want to see a full options chain with all the Greeks and real-time data so that I can make informed trading decisions.
- As a **Mobile Trader**, I want a touch-optimized interface to quickly select expirations and execute trades from the options chain.
- As a **Visual Trader**, I want to see a payoff chart before placing a trade so that I can understand my potential profit and loss.
- As any **Trader**, I want to track my options positions with their key metrics (Greeks, DTE) within my portfolio.

## 3. Scope
### In Scope
- Trading of FTSE/ATHEX 25 Index Options only.
- Single-leg strategies: Buying and selling of individual calls and puts.
- A dedicated top-level "Options" tab in the main navigation.
- A T-shaped options chain view (Calls/Strikes/Puts).
- Real-time data for the options chain via WebSockets.
- Display of Bid, Ask, Last, Volume, Open Interest (OI), and Implied Volatility (IV) for each contract.
- Toggle to display Greeks (Delta, Gamma, Theta, Vega) for each contract.
- Visual distinction for In-the-Money (ITM) and Out-of-the-Money (OTM) contracts.
- Color-coding for calls (green) and puts (red).
- A horizontal scrolling selector for expiration dates.
- Quick trade execution from a bottom sheet initiated by tapping a bid/ask cell.
- Payoff charts showing breakeven, profit/loss zones, and the current index price.
- A "Simple Mode" that abstracts away complex jargon.
- An "Advanced Mode" that provides full data and terminology.

### Out of Scope
- Options on individual stocks or other indices.
- Multi-leg options strategies (e.g., spreads, condors).
- Options strategy builder or backtesting tools.
- Advanced order types beyond market orders for options.
- Desktop-specific trading interfaces like a trading ladder.

## 4. Functional Requirements
- **FR-1: Options Chain Display**
  - AC-1.1: The system must display a T-shaped options chain with calls on the left, strike prices in the center, and puts on the right.
  - AC-1.2: Each row in the chain must display the bid, ask, last price, volume, open interest, and implied volatility for the contract.
  - AC-1.3: The chain must clearly distinguish between ITM and OTM contracts using a shaded background.
  - AC-1.4: Data in the options chain must update in real-time (<100ms latency) via a WebSocket connection.

- **FR-2: Expiration Selection**
  - AC-2.1: Users must be able to select different expiration dates for the options chain.
  - AC-2.2: Expiration dates must be presented in a horizontally scrolling list of pills above the options chain.

- **FR-3: Trade Execution**
  - AC-3.1: Tapping on a bid or ask price in the options chain must open a trade execution bottom sheet.
  - AC-3.2: The bottom sheet must display a payoff chart for the selected contract.
  - AC-3.3: The payoff chart must visualize the breakeven point, maximum profit zone (green), and maximum loss zone (red).
  - AC-3.4: Users must be able to execute a market order by swiping a confirmation control.

- **FR-4: Simple/Advanced Mode**
  - AC-4.1: In "Simple Mode," the interface must use plain language (e.g., "Bet index goes up").
  - AC-4.2: In "Advanced Mode," the interface must display full terminology and all available data, including the Greeks.
  - AC-4.3: Users must be able to toggle a view to see the Greeks (Delta, Gamma, Theta, Vega) for each contract.

- **FR-5: Portfolio Integration**
  - AC-5.1: Open options positions must be displayed in a dedicated "Options" tab within the user's portfolio.
  - AC-5.2: The portfolio view for options must include the Greeks and Days Till Expiration (DTE) for each position.

## 5. Technical Implementation
See `CLAUDE.md` and `docs/02_Tech_Spec.md` for the complete implementation architecture.

## 6. Component Implementation
This section lists every component required to build this feature. Build them in order: Primitives -> Composites -> Layouts.

### Tier 0: Primitives
- `Card`: For containing option contract details.
- `Text`: For displaying all numerical and textual data.
- `Icon`: For visual cues (e.g., flame icon for streaks).
- `Button`: For actions like toggling Greeks.
- `BottomSheet`: For the trade execution flow.
- `SwipeConfirm`: For order execution.

### Tier 1: Composites
- `OptionsChainRow`: A single row in the options chain table.
- `ExpirationPill`: A tappable element for selecting an expiration date.
- `PayoffChart`: The interactive chart showing potential profit and loss.
- `GreeksDisplay`: The view that shows the Delta, Gamma, Theta, and Vega values.

### Tier 2: Layouts
- `OptionsTabLayout`: The main layout for the entire options trading screen.
- `OptionsChainLayout`: The T-shaped layout for the calls, strikes, and puts.
- `TradeExecutionSheetLayout`: The layout for the bottom sheet used for placing trades.
