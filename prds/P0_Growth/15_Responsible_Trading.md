# PRD: 15_Responsible_Trading

## 1. Overview
A concise paragraph explaining what this feature is and why it matters for AGRX.

## 2. User Stories
- As a trader, I want to set daily, weekly, and monthly loss limits to manage my risk and prevent significant losses.
- As a trader, I want to be able to take a break from trading for a set period (e.g., 24 hours, 7 days, 30 days) to avoid emotional or impulsive decisions.
- As a trader, I want to see clear risk warnings on high-volatility instruments like options and futures before I invest.
- As a trader, I want to understand the overall health of my portfolio through indicators like a diversification score and a risk level.
- As a new trader, I want to receive educational nudges when my trading patterns are identified as risky, so I can learn and improve.

## 3. Scope
### In Scope
- User-configurable daily, weekly, and monthly loss limits.
- "Take a break" feature to temporarily disable trading.
- Risk warnings on options, futures, and high-volatility stocks.
- Portfolio health indicators (diversification score, risk level).
- Educational nudges for risky trading patterns.
- Futures-specific safeguards: mandatory educational gate, stop-loss prompts, position limits, and real-time margin monitoring.

### Out of Scope
- Automated portfolio rebalancing.
- Personalized financial advice or recommendations.
- Algorithmic trading strategies.

## 4. Functional Requirements
- **FR-1: User-Configurable Loss Limits**
  - AC-1.1: Users can access a settings page to set their desired daily, weekly, and monthly loss limits.
  - AC-1.2: Once a loss limit is reached, the user is prevented from opening new positions until the period resets.
  - AC-1.3: The user receives a notification when they approach a loss limit (e.g., at 80% of the limit).
- **FR-2: "Take a Break" Feature**
  - AC-2.1: Users can initiate a "take a break" period of 24 hours, 7 days, or 30 days from their account settings.
  - AC-2.2: During the break period, the user is logged out and cannot log back in until the period expires.
  - AC-2.3: The user is notified via email or push notification when their break period has ended.
- **FR-3: Risk Warnings**
  - AC-3.1: A clear and prominent risk warning is displayed when a user views a high-volatility stock, an options contract, or a futures contract.
  - AC-3.2: The warning is dismissible for the current session but reappears on subsequent visits.
- **FR-4: Portfolio Health Indicators**
  - AC-4.1: The main portfolio screen displays a diversification score, calculated based on the user's holdings.
  - AC-4.2: The portfolio screen also displays a risk level (e.g., Low, Medium, High) based on the volatility of the assets held.
- **FR-5: Educational Nudges**
  - AC-5.1: The system identifies risky trading patterns, such as frequent trading of high-risk instruments or holding a highly concentrated portfolio.
  - AC-5.2: When a risky pattern is detected, the user is shown an educational nudge with a link to relevant learning materials.
- **FR-6: Futures-Specific Safeguards**
  - AC-6.1: Users must complete a mandatory educational module and pass a short quiz before they can access futures trading.
  - AC-6.2: A stop-loss order is suggested for every futures trade, with a pre-filled but adjustable value.
  - AC-6.3: Hard position limits are enforced for all futures contracts to limit excessive exposure.
  - AC-6.4: Real-time margin monitoring is in place, with clear warnings and notifications as margin levels decrease.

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
- Modal

### Tier 1: Composites
- `LossLimitSetting`
- `TakeABreakModal`
- `RiskWarningBanner`
- `PortfolioHealthIndicator`
- `EducationalNudge`

### Tier 2: Layouts
- `ResponsibleTradingSettingsLayout`
