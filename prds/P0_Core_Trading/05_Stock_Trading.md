# PRD: 05_Stock_Trading

## 1. Overview
A concise paragraph explaining what this feature is and why it matters for AGRX.

## 2. User Stories
- As a new investor, I want to buy fractional shares with a small amount of money so that I can start investing without a large capital.
- As a trader, I want to use market orders with a swipe-to-confirm action so that I can execute trades quickly.
- As an experienced trader, I want to use limit and stop-loss orders so that I can have more control over my trades.
- As a long-term investor, I want to set up recurring investments so that I can automate my investment strategy.
- As a trader, I want to see real-time order book data so that I can make more informed trading decisions.
- As a user, I want to track the status of my orders and view my order history so that I can keep track of my trading activity.

## 3. Scope
### In Scope
- Market orders with swipe-to-confirm.
- Fractional shares from €1.
- Pre-set quick amounts for buying (€1, €5, €10, €25, €50, €100).
- Limit orders with price and duration (day/GTC).
- Stop-loss orders.
- Recurring investments.
- Real-time order book (Level 2 in Advanced mode).
- Inline order confirmation with price preview.
- Order status tracking and history.
- Trading of all ATHEX-listed securities.
### Out of Scope
- Trading of securities not listed on the ATHEX exchange.
- Margin trading for stocks.
- Short selling of stocks.
- Advanced order types beyond limit and stop-loss.

## 4. Functional Requirements
- **FR-1: Market Orders**
  - AC-1.1: Users can select a stock and initiate a market buy or sell order.
  - AC-1.2: The order is executed at the current best market price.
  - AC-1.3: A swipe-to-confirm action is required to place the order.
- **FR-2: Fractional Shares**
  - AC-2.1: Users can buy fractions of a share, starting from €1.
- **FR-3: Quick Amounts**
  - AC-3.1: When buying, users are presented with pre-set amounts: €1, €5, €10, €25, €50, €100.
- **FR-4: Limit Orders**
  - AC-4.1: Users can place limit orders by specifying a price.
  - AC-4.2: Users can set the duration of the limit order to 'Good for Day' (day) or 'Good 'til Canceled' (GTC).
- **FR-5: Stop-Loss Orders**
  - AC-5.1: Users can place stop-loss orders to automatically sell a stock if it reaches a certain price.
- **FR-6: Recurring Investments**
  - AC-6.1: Users can set up automatic, recurring investments for a specific stock.
- **FR-7: Real-Time Order Book**
  - AC-7.1: In Advanced mode, users can view the real-time Level 2 order book for a stock.
- **FR-8: Order Confirmation and Status**
  - AC-8.1: Users see an inline order confirmation with a price preview before placing an order.
  - AC-8.2: After placing an order, users can track its status (e.g., pending, filled, canceled).
  - AC-8.3: A history of all past orders is available to the user.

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
- Switch

### Tier 1: Composites
- `SwipeToConfirmButton`
- `QuickAmountSelector`
- `OrderTypeSelector`
- `PriceInput`
- `DurationPicker`
- `OrderBook`
- `OrderHistoryItem`

### Tier 2: Layouts
- `TradeExecutionSheet`
- `OrderHistoryScreen`
