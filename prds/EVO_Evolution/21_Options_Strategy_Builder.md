# PRD: 21_Options_Strategy_Builder

## 1. Overview
The Options Strategy Builder is an advanced feature for experienced traders on the AGRX platform. It enables users to construct and execute complex, multi-leg option strategies, moving beyond single-leg trades. This tool is crucial for retaining sophisticated users by providing them with the powerful and flexible instruments they require for advanced hedging and speculation. It allows for the creation of custom strategies, the use of pre-defined templates for common strategies, visual analysis of potential profit and loss through payoff charts, and the ability to backtest strategies against historical data.

## 2. User Stories
- As an advanced options trader, I want to build and execute multi-leg option strategies so that I can implement complex trading ideas.
- As a speculative trader, I want to use pre-built strategy templates to quickly deploy common options strategies like Iron Condors or Butterflies.
- As a risk-averse investor, I want to visualize the payoff diagram of a strategy before entering the trade so that I can understand my maximum profit, loss, and breakeven points.
- As a data-driven trader, I want to backtest my custom strategies against historical market data to assess their potential performance before risking real capital.

## 3. Scope
### In Scope
- Construction of custom multi-leg option strategies (up to 4 legs).
- A library of pre-defined, popular option strategy templates (e.g., Covered Call, Straddle, Strangle, Iron Condor, Butterfly Spread).
- Real-time payoff charts that visualize the profit/loss profile of the selected strategy.
- Backtesting engine to test custom and template strategies against historical options data.
- Execution of the entire multi-leg strategy as a single, atomic order.

### Out of Scope
- Strategies involving more than 4 legs.
- Automated execution of strategies based on technical indicators or other signals.
- Social sharing of custom-built strategies.
- Options strategies involving futures or other asset classes.

## 4. Functional Requirements
- **FR-1: Strategy Construction Interface**
  - AC-1.1: The user must be able to add up to four individual option legs to a strategy.
  - AC-1.2: Each leg must allow the user to specify the underlying, expiration, strike, type (Call/Put), and action (Buy/Sell).
  - AC-1.3: The interface must provide a running calculation of the net debit/credit for the entire strategy.

- **FR-2: Strategy Template Library**
  - AC-2.1: The user must be able to browse and select from a list of at least 10 pre-defined options strategies.
  - AC-2.2: Selecting a template should pre-populate the strategy construction interface with the corresponding legs.
  - AC-2.3: The user must be able to modify the parameters (e.g., strike width) of a selected template.

- **FR-3: Payoff Chart Visualization**
  - AC-3.1: A real-time payoff chart must be displayed for the constructed strategy.
  - AC-3.2: The chart must clearly indicate the maximum profit, maximum loss, and breakeven points.
  - AC-3.3: The chart must update instantly as the user modifies the strategy's legs.

- **FR-4: Backtesting Engine**
  - AC-4.1: The user must be able to select a historical date range to backtest the current strategy.
  - AC-4.2: The backtest results must show the theoretical P&L of the strategy over the selected period.

- **FR-5: Single-Order Execution**
  - AC-5.1: The user must be able to submit the entire multi-leg strategy as a single order to the exchange.
  - AC-5.2: The platform must ensure that all legs of the strategy are executed together (atomically) or not at all.

## 5. Technical Implementation
See `CLAUDE.md` and `docs/02_Tech_Spec.md` for the complete implementation architecture.

## 6. Component Implementation
This section lists every component required to build this feature. Build them in order: Primitives -> Composites -> Layouts.

### Tier 0: Primitives
- Button
- Card
- Icon
- Text
- Input
- Toggle
- Chart
- Table

### Tier 1: Composites
- `StrategyLegInput`: A component for defining a single leg of an options strategy (strike, expiry, type, etc.).
- `PayoffChart`: A chart component for visualizing the profit and loss of an options strategy.
- `StrategyTemplateCard`: A card to display a pre-defined strategy template in the library.
- `BacktestResultDisplay`: A component to show the results of a strategy backtest.

### Tier 2: Layouts
- `StrategyBuilderLayout`: The main layout for the strategy builder, containing the leg inputs, payoff chart, and execution controls.
- `TemplateLibraryLayout`: The layout for browsing and selecting strategy templates.
