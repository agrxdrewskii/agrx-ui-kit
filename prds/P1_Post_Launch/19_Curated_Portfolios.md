# PRD: 19_Curated_Portfolios

## 1. Overview
Curated Portfolios are pre-built, thematic investment baskets designed to simplify the investment process for AGRX users. By offering diversified, one-tap investment products such as "Blue Chips" or "Dividend Stars," this feature lowers the barrier to entry for novice investors and provides a convenient option for experienced users who want to quickly invest in a specific strategy. This aligns with AGRX's goal of making investing accessible and straightforward, removing the friction of individual stock picking for users who want broad market exposure.

## 2. User Stories
- As a new investor, I want to invest in a diversified portfolio without doing extensive research so that I can get started easily and confidently.
- As a busy professional, I want to quickly invest in a theme I believe in, like 'Growth' or 'Top ATHEX Performers,' so that I can align my investments with my long-term views without spending hours on research.
- As a user exploring the app, I want to see pre-built investment options so that I can understand the types of investment strategies AGRX offers.
- As a goal-oriented investor, I want to invest in a portfolio focused on a specific outcome, such as 'Dividend Stars,' so that I can build a passive income stream.

## 3. Scope
### In Scope
- A list of pre-defined, curated portfolios: Blue Chips, Dividend Stars, Growth, and Top ATHEX Performers.
- A dedicated screen or section within the app to browse and learn about the available curated portfolios.
- A detail view for each portfolio showing its name, description, and the list of underlying assets with their respective weightings.
- A simple, one-tap investment flow allowing users to invest a minimum of €10 into a selected portfolio.
- The automatic purchase of the underlying fractional shares of the portfolio according to their defined weights upon investment.

### Out of Scope
- User-created or customizable portfolios.
- Automatic or periodic rebalancing of the portfolios after the initial investment.
- Advanced performance analytics, backtesting, or comparison tools for the curated portfolios.
- Social features such as sharing, copying, or commenting on curated portfolios.

## 4. Functional Requirements
- **FR-1: Browse Curated Portfolios**
  - AC-1.1: The application must display a list of all available curated portfolios in a dedicated section.
  - AC-1.2: Each portfolio listed must display its name (e.g., "Blue Chips") and a concise description of its investment strategy.
  - AC-1.3: Tapping a portfolio must navigate the user to a detail screen that lists all constituent assets and their percentage weights.

- **FR-2: Invest in a Curated Portfolio**
  - AC-2.1: The portfolio detail screen must feature a clear and prominent "Invest" call-to-action button.
  - AC-2.2: The investment flow must prompt the user to enter an investment amount, enforcing a minimum of €10.
  - AC-2.3: The investment must be executable via a single confirmation action (e.g., swipe-to-confirm) to ensure a seamless user experience.
  - AC-2.4: Upon confirmation, the system must automatically execute market orders to purchase the underlying assets as fractional shares, corresponding to the portfolio's weights and the user's total investment amount.
  - AC-2.5: A success confirmation message or screen must be displayed immediately following the successful execution of all trades.

- **FR-3: View Portfolio Holdings**
  - AC-3.1: After a successful investment, the individual assets purchased through the curated portfolio must be visible in the user's primary portfolio/holdings list.
  - AC-3.2: The holdings acquired via a curated portfolio will be treated as standard individual holdings and will not be segregated or labeled differently within the main portfolio view.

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

### Tier 1: Composites
- `PortfolioCard`: A card component used in a list to display summary information for a single curated portfolio, including its name and description.
- `AssetWeightListItem`: A list item component to display an individual asset and its corresponding percentage weight within a portfolio's detail view.
- `InvestmentInputSheet`: A bottom sheet component that allows users to input their desired investment amount.

### Tier 2: Layouts
- `CuratedPortfoliosScreenLayout`: The main screen layout for browsing the list of available curated portfolios.
- `PortfolioDetailLayout`: The layout for the portfolio detail screen, which includes the asset list, description, and investment CTA.
