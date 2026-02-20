# PRD: 22_Trading_Ladder

## 1. Overview
A trading ladder, also known as a Depth of Market (DOM) or Level 2 order book, is an advanced trading interface that provides a real-time, vertical view of the order book for a specific security. It displays a list of prices above and below the current market price, along with the volume of buy (bid) and sell (ask) orders at each price level. For AGRX, introducing a Trading Ladder as part of an "Advanced Desktop" experience is crucial for attracting and retaining sophisticated, high-frequency traders. This feature provides the speed and market transparency necessary for scalping and day trading strategies, directly aligning with the platform's goal of offering both simple and advanced trading modes.

## 2. User Stories
- As an advanced day trader, I want to see a real-time, vertical display of market depth so that I can accurately gauge supply and demand and identify potential support and resistance levels.
- As a scalper, I want to place, modify, and cancel orders with a single click directly from the price ladder so that I can react to market movements with maximum speed.
- As a technical trader, I want to use keyboard shortcuts to manage my trades on the ladder so that I can execute orders without taking my hands off the keyboard.
- As a futures trader, I want the trading ladder integrated with my chart and position information so that I can manage my entries, exits, stop-losses, and take-profits from a single, unified interface.

## 3. Scope
### In Scope
- Real-time display of bid and ask volume at multiple price levels for stocks and futures.
- Single-click and keyboard shortcut functionality for placing limit and market orders.
- Ability to quickly cancel individual orders or all working orders.
- Drag-and-drop modification of working limit orders to new price levels.
- Clear visualization of the user's current working orders and open positions on the ladder.
- A volume profile indicator alongside the price ladder to show historical trade volume at each price.
- Integration within a new "Advanced Desktop" view that also supports multi-chart layouts.

### Out of Scope
- Integration with options trading (options chains will use a separate, dedicated interface).
- Complex, algorithmic order types (e.g., Iceberg, TWAP, VWAP) are not included in this initial version.
- Social and copy-trading features will not be integrated into the ladder interface.
- Automated trading strategies based on ladder events.

## 4. Functional Requirements
- **FR-1: Real-Time Ladder Display**
  - AC-1.1: The ladder must display at least 10 price levels above and 10 levels below the current market price.
  - AC-1.2: Bid sizes, ask sizes, and price levels must update in real-time from the exchange feed (latency < 100ms).
  - AC-1.3: The current market price (last traded price) must be clearly highlighted and centered by default.
  - AC-1.4: The user's active limit orders must be visually distinct and displayed in the corresponding bid/ask column at the correct price level.

- **FR-2: Order Execution from Ladder**
  - AC-2.1: Clicking on a price level in the 'Bid' column shall instantly place a limit buy order at that price with a pre-set quantity.
  - AC-2.2: Clicking on a price level in the 'Ask' column shall instantly place a limit sell order at that price with a pre-set quantity.
  - AC-2.3: Dedicated buttons for 'Buy Market' and 'Sell Market' must be present.
  - AC-2.4: The user must be able to pre-configure the default order quantity.

- **FR-3: Order Management**
  - AC-3.1: A user can cancel a specific working order by clicking an 'X' icon that appears next to their order on the ladder.
  - AC-3.2: A user can modify the price of a working limit order by clicking and dragging the order indicator to a new price level on the ladder.
  - AC-3.3: A 'Cancel All' button must be available to immediately cancel all working orders for the selected instrument.

- **FR-4: Keyboard Shortcuts**
  - AC-4.1: The interface must support configurable keyboard shortcuts (hotkeys) for critical actions, including: place limit buy/sell, place market buy/sell, and cancel all orders.
  - AC-4.2: Shortcut execution must provide immediate visual feedback on the ladder.

- **FR-5: Multi-Chart Integration**
  - AC-5.1: The Trading Ladder will be a component within the "Advanced Desktop" view.
  - AC-5.2: The instrument displayed on the ladder must be synchronized with the active chart, meaning a change in one updates the other.

## 5. Technical Implementation
See `CLAUDE.md` and `docs/02_Tech_Spec.md` for the complete implementation architecture.

## 6. Component Implementation
This section lists every component required to build this feature. Build them in order: Primitives -> Composites -> Layouts.

### Tier 0: Primitives
- `Button`: For market orders, cancel all, etc.
- `Text`: For displaying prices, sizes, and labels.
- `Card`: To contain the ladder module.
- `Icon`: For cancellation actions and other indicators.
- `Grid`: To structure the ladder's columns and rows.
- `Row`: A single row within the grid.
- `Input`: For setting default order quantity.

### Tier 1: Composites
- `PriceLevelRow`: A component for a single row in the ladder, containing cells for bid size, price, and ask size.
- `OrderEntryCell`: A clickable cell within a `PriceLevelRow` that triggers an order.
- `WorkingOrderIndicator`: A visual marker that shows the user's active order at a specific price level.
- `VolumeProfileBar`: A horizontal bar shown alongside a `PriceLevelRow` to indicate historical volume.
- `QuantitySelector`: An input component with steppers to adjust the default order quantity.

### Tier 2: Layouts
- `TradingLadderLayout`: The main component that assembles the rows, order entry logic, and management buttons into a functional ladder.
- `AdvancedDesktopWorkspace`: A top-level layout that will contain the `TradingLadderLayout`, `MultiChartLayout`, and other advanced trading widgets.
