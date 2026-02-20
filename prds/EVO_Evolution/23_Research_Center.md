# PRD: 23_Research_Center

## 1. Overview
A concise paragraph explaining what this feature is and why it matters for AGRX.

The Research Center is a comprehensive suite of analytical tools designed to empower AGRX users with the data and insights needed to make informed investment decisions. By providing access to professional-grade data, including analyst ratings, financial statements, and economic calendars, the Research Center helps transition users from speculative trading to strategic investing. This feature is crucial for building user confidence, fostering a more sophisticated trading environment, and establishing AGRX as a platform for serious market participants.

## 2. User Stories
- As a **Fundamental Investor**, I want to **review a company's financial statements (Income, Balance Sheet, Cash Flow)** so that I can **assess its long-term financial health and valuation**.
- As a **Technical Trader**, I want to **access analyst ratings and price targets** so that I can **gauge market sentiment and identify potential price movements**.
- As a **Swing Trader**, I want to **view a calendar of upcoming economic events and earnings reports** so that I can **anticipate market volatility and adjust my positions accordingly**.
- As a **Growth Investor**, I want to **use a stock screener with customizable filters (e.g., market cap, P/E ratio, revenue growth)** so that I can **discover new investment opportunities that match my criteria**.
- As a **New User**, I want to **see simplified explanations and key metrics for a stock** so that I can **understand the basics of a company before investing**.

## 3. Scope
### In Scope
- Analyst consensus ratings (Buy, Hold, Sell) and price targets.
- Detailed company financial statements (Quarterly & Annual).
- An economic calendar for major market-moving events.
- A powerful stock screener with a variety of fundamental and technical filters.
- Key corporate information, including executive profiles and company summary.

### Out of Scope
- AI-powered or algorithmic trading recommendations.
- Social media sentiment analysis.
- Portfolio backtesting capabilities (covered in `21_Options_Strategy_Builder`).
- Proprietary AGRX research reports (potential future evolution).

## 4. Functional Requirements

- **FR-1: Analyst Ratings Display**
  - AC-1.1: The system must display a consensus analyst rating (e.g., "Strong Buy", "Hold") for each stock.
  - AC-1.2: The system must show the average analyst price target, the high estimate, and the low estimate.
  - AC-1.3: The system must provide a list of recent ratings from individual analysts, including the analyst's firm and their specific rating.

- **FR-2: Financial Statement Viewer**
  - AC-2.1: Users must be able to access and view a company's Income Statement, Balance Sheet, and Cash Flow Statement.
  - AC-2.2: The system must provide options to toggle between quarterly and annual data for all financial statements.
  - AC-2.3: Key financial ratios (e.g., P/E, EPS, Debt-to-Equity) must be calculated and displayed prominently.

- **FR-3: Economic Calendar**
  - AC-3.1: The system must display a calendar of significant upcoming economic events (e.g., GDP reports, inflation data, central bank meetings).
  - AC-3.2: Each event must show its date, the expected market impact (Low, Medium, High), and the actual, forecast, and previous values.
  - AC-3.3: Users must be able to filter the calendar by country and impact level.

- **FR-4: Stock Screener**
  - AC-4.1: The screener must allow users to filter the entire universe of tradable stocks based on dozens of criteria.
  - AC-4.2: Filter categories must include Descriptive (Sector, Industry, Market Cap), Fundamental (P/E, EPS Growth, Dividend Yield), and Technical (52-Week High/Low, Moving Averages).
  - AC-4.3: The results must be displayed in a sortable table, and users must be able to save their screen configurations.

## 5. Technical Implementation
See `CLAUDE.md` and `docs/02_Tech_Spec.md` for the complete implementation architecture.

## 6. Component Implementation
This section lists every component required to build this feature. Build them in order: Primitives -> Composites -> Layouts.

### Tier 0: Primitives
- `Card`: For containing distinct sections like Analyst Ratings or Key Stats.
- `Icon`: For visual cues (e.g., impact level on calendar, rating icons).
- `Text`: For all textual information.
- `Button`: For actions like applying filters or saving screens.
- `Tabs`: For switching between Financial Statements (Income, Balance, Cash Flow).
- `Table`: For displaying financial data and screener results.
- `Pill`: For filter tags and calendar event types.
- `Input`: For custom values in the screener.
- `Slider`: For range-based filters in the screener.

### Tier 1: Composites
- `AnalystRatingMeter`: A visual gauge showing the consensus analyst rating.
- `FinancialStatementTable`: A structured table for displaying quarterly/annual financial data.
- `EventCalendarView`: The interactive calendar for economic events.
- `StockScreenerForm`: The complete form with all filter options for the stock screener.
- `MetricChip`: A small component displaying a single key metric (e.g., 'P/E: 15.2').

### Tier 2: Layouts
- `ResearchCenterLayout`: The main container for the entire research section, likely using tabs for different tools (Screener, Calendar).
- `StockDetailResearchTab`: The layout for the 'Research' tab within a specific stock's detail page, containing ratings, financials, etc.
