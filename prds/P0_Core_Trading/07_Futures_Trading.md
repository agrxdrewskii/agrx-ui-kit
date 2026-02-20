# PRD: 07_Futures_Trading

## 1. Overview
Futures Trading is a core feature for AGRX, providing users with the ability to speculate on the future price of the FTSE/ATHEX 25 index. It is accessible via a dedicated top-level tab in the application, signaling its importance alongside spot and options trading. This feature caters to both novice and experienced traders through a simple/advanced mode toggle, and it integrates robust risk management safeguards to protect users. By offering leveraged exposure to the primary Greek index, AGRX empowers users to engage in more sophisticated trading strategies, enhancing user engagement and platform trading volume.

## 2. User Stories
- As a **Novice Trader**, I want to easily bet on the market direction (up or down) so that I can participate in futures trading without needing to understand complex jargon.
- As an **Advanced Trader**, I want to see full contract specifications and use various order types so that I can execute precise trading strategies.
- As a **Trader**, I want to see my required margin and potential liquidation price before placing a trade so that I can manage my risk effectively.
- As a **Trader**, I want a constantly visible margin health indicator so that I can monitor my account's risk level at a glance.
- As a **Mobile Trader**, I want to quickly select a futures contract by its expiration month and place a trade from a simple bottom sheet so that I can react to market movements swiftly.

## 3. Scope
### In Scope
- Trading of FTSE/ATHEX 25 Index Futures.
- A dedicated top-level "Futures" tab for easy access.
- A contract selector using horizontal scrollable pills for different expiry months.
- A detailed contract card showing last price, change, bid/ask, volume, open interest, and required margin.
- A "Quick Trade" flow initiated from a bottom sheet for both long (Buy) and short (Sell) positions.
- Pre-filled order forms with default quantity (1 contract), live price, and a P&L preview.
- A persistent, color-coded margin health bar (green, amber, red).
- Display of the estimated liquidation price on every position and order confirmation screen.
- Automated stop-loss suggestions for every new order.
- Dual-mode interface: a "Simple" mode with simplified language and a "Advanced" mode with full technical details.
- Integration with the portfolio, showing futures positions with margin and liquidation price under a dedicated "Futures" tab.
- Specific risk management safeguards including a mandatory educational gate, suitability assessment, position limits, and real-time margin monitoring.

### Out of Scope
- Futures on individual stocks or other indices.
- Multi-leg futures strategies (e.g., spreads).
- Physical commodity futures.
- Advanced order types beyond market, limit, and stop-loss in the initial launch.

## 4. Functional Requirements

- **FR-1: Contract Discovery and Selection**
  - AC-1.1: The UI must display a dedicated "Futures" tab in the main navigation.
  - AC-1.2: Within the Futures tab, a horizontal scrollable list of pills must allow users to select contracts by their expiration month.
  - AC-1.3: Tapping an expiry month pill loads the corresponding contract details.

- **FR-2: Contract Information Display**
  - AC-2.1: A card or dedicated section for the selected contract must display the last traded price, daily price change, current bid/ask, trading volume, and open interest.
  - AC-2.2: The card must clearly display the initial margin required to open a position of 1 contract.

- **FR-3: Trade Execution Flow**
  - AC-3.1: Users can initiate a trade by tapping "Buy" (Long) or "Sell" (Short) buttons, which brings up a trade execution bottom sheet.
  - AC-3.2: The bottom sheet must be pre-filled with the direction (Buy/Sell), a quantity of 1 contract, and the current market price.
  - AC-3.3: The sheet must display the required margin for the trade and a real-time preview of potential P&L.
  - AC-3.4: The system must suggest a stop-loss order on every new trade ticket.
  - AC-3.5: Users must confirm the trade with a swipe-to-confirm action.

- **FR-4: Risk and Margin Display**
  - AC-4.1: A margin health bar must be persistently visible on all futures-related screens.
  - AC-4.2: The bar's color must change dynamically: green (>75% health), amber (30-75%), and red (<30%).
  - AC-4.3: The estimated liquidation price for a new position must be displayed on the order confirmation screen.
  - AC-4.4: For existing positions, the liquidation price must be displayed in the portfolio view.

- **FR-5: Simple/Advanced Modes**
  - AC-5.1: In "Simple" mode, actions shall be labeled "Bet index goes up" / "Bet index goes down" and margin is referred to as "deposit required".
  - AC-5.2: In "Advanced" mode, standard industry terminology (Long, Short, Margin, etc.) is used, and a full margin table is accessible.

- **FR-6: Regulatory & Safety Gates**
  - AC-6.1: First-time futures traders must complete a mandatory educational module and pass a short quiz.
  - AC-6.2: Users must pass a suitability assessment before being allowed to trade futures.
  - AC-6.3: The system must enforce pre-defined limits on the total open position size per user.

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
- Pill

### Tier 1: Composites
- `ContractCard` (Displays futures contract details)
- `HorizontalPillSelector` (For contract expiry selection)
- `TradeBottomSheet` (For quick trade execution)
- `MarginHealthBar` (Visual indicator of margin status)
- `SwipeToConfirmButton`

### Tier 2: Layouts
- `FuturesTabLayout` (Main layout for the futures section)
- `PositionRow` (Component for displaying a single futures position in the portfolio)
