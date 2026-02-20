# PRD: 08_Portfolio_Management

## 1. Overview
A concise paragraph explaining what this feature is and why it matters for AGRX.

## 2. User Stories
- As a trader, I want to see my real-time portfolio value and P&L so that I can quickly assess my overall financial status.
- As an investor, I want to view my holdings with cost basis, current value, and gain/loss to track the performance of individual assets.
- As an options trader, I want to see the Greeks and DTE for my options positions to manage my risk and strategy.
- As a futures trader, I want to monitor the margin and liquidation price for my futures positions to avoid forced liquidation.
- As a long-term investor, I want to track dividends received to see the cash flow from my investments.
- As a social trader, I want to see my copy trading positions in a dedicated tab to distinguish them from my personal trades.
- As a user, I want to view my transaction history and be able to export it for tax or record-keeping purposes.

## 3. Scope
### In Scope
- Real-time portfolio value and P&L display.
- Detailed view of holdings including cost basis, current value, and gain/loss.
- Specific details for options positions (Greeks, DTE).
- Specific details for futures positions (margin, liquidation price).
- Performance analytics with a chart.
- Dividend tracking.
- A dedicated tab for copy trading positions.
- Transaction history with an export function.
- Tabs to filter portfolio by asset type (All, Stocks, Options, Futures, Copied).
### Out of Scope
- Advanced portfolio analysis tools (e.g., Monte Carlo simulations).
- Portfolio rebalancing recommendations.
- Tax-loss harvesting suggestions.
- Integration with external brokerage accounts.

## 4. Functional Requirements
- **FR-1: Real-time Portfolio View**
  - AC-1.1: The portfolio screen must display the total portfolio value, updated in real-time (or with a refresh button).
  - AC-1.2: The daily and total P&L must be prominently displayed with dynamic color-coding (green for profit, red for loss).
- **FR-2: Holdings Display**
  - AC-2.1: The portfolio must be organized into tabs: "All", "Stocks", "Options", "Futures", and "Copied".
  - AC-2.2: Each stock holding must show the ticker, quantity, cost basis, current value, and unrealized gain/loss.
  - AC-2.3: Each options position must show the underlying, contract details, quantity, current value, Greeks (Delta, Gamma, Theta, Vega), and Days to Expiration (DTE).
  - AC-2.4: Each futures position must show the contract, quantity, current value, margin used, and liquidation price.
- **FR-3: Performance Analytics**
  - AC-3.1: A performance chart must be available, showing portfolio value over selectable time periods (1D, 1W, 1M, 3M, 1Y, All).
- **FR-4: Dividend Tracking**
  - AC-4.1: A dedicated section or notification must celebrate and track received dividends.
- **FR-5: Transaction History**
  - AC-5.1: A complete transaction history must be available, showing all trades, deposits, and withdrawals.
  - AC-5.2: The transaction history must be exportable to a CSV or PDF file.

## 5. Technical Implementation
See `CLAUDE.md` and `docs/02_Tech_Spec.md` for the complete implementation architecture.

## 6. Component Implementation
This section lists every component required to build this feature. Build them in order: Primitives -> Composites -> Layouts.

### Tier 0: Primitives
- Card
- Text
- Icon
- Button
- Tab
- Chart

### Tier 1: Composites
- `PortfolioValueSummary`
- `HoldingsListItem`
- `OptionsPositionListItem`
- `FuturesPositionListItem`
- `PerformanceChart`
- `TransactionHistoryRow`

### Tier 2: Layouts
- `PortfolioScreenLayout`
- `HeaderWithTabs`
