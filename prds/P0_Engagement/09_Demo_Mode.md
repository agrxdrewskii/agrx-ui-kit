# PRD: 09_Demo_Mode

## 1. Overview
Demo Mode is a critical feature for user acquisition and education, providing a sandboxed trading environment with a €100,000 virtual portfolio. It allows new users to experience the full functionality of the AGRX platform, including stock, options, and futures trading, without any financial risk or the need to provide banking details. By offering an identical user interface to the live environment, Demo Mode helps build user confidence, facilitates the testing of trading strategies, and serves as a risk-free educational tool. This feature is essential for converting prospective users into active traders by lowering the barrier to entry and showcasing the platform's value proposition from the very first session.

## 2. User Stories
- As a new user, I want to try the platform without depositing money so that I can evaluate it risk-free.
- As a cautious investor, I want to test my trading strategies in a simulated environment so that I can gain confidence before applying them with real capital.
- As a beginner, I want to learn how to trade options and futures without the fear of losing money so that I can understand the mechanics of these complex instruments.
- As a user in a demo competition, I want to compete against others to see who can achieve the highest returns, so that I can test my skills and win prizes.

## 3. Scope
### In Scope
- A virtual portfolio of €100,000.
- A user interface that is identical to the live trading environment.
- Instant access to Demo Mode without requiring bank details.
- The ability to participate in demo competitions.
- A clear and persistent "DEMO MODE" banner to avoid confusion.
- A seamless one-click process to transition from demo to a live account.
### Out of Scope
- Real-money trading.
- Withdrawal of virtual funds.
- KYC verification for demo-only users.
- Access to live-only features (if any).

## 4. Functional Requirements
- **FR-1: Virtual Portfolio**
  - AC-1.1: Upon first access to Demo Mode, a user is allocated a virtual portfolio of €100,000.
  - AC-1.2: The virtual portfolio balance updates in real-time based on simulated trading activity.
  - AC-1.3: The portfolio value can be reset to the initial €100,000, but with a clear warning and a cooldown period to prevent abuse.
- **FR-2: UI/UX Parity**
  - AC-2.1: The Demo Mode interface, including charts, order forms, and navigation, is visually and functionally identical to the live trading environment.
  - AC-2.2: A prominent, non-dismissible banner or watermark is always visible, clearly indicating that the user is in "DEMO MODE".
- **FR-3: Seamless Transition to Live**
  - AC-3.1: A clear call-to-action is present to guide users to open a live account.
  - AC-3.2: The transition process should be smooth and require minimal steps, ideally initiating the KYC and funding process directly.
- **FR-4: Demo Competitions**
  - AC-4.1: Users can join and participate in trading competitions using their demo accounts.
  - AC-4.2: Leaderboards for demo competitions are displayed, showing rankings based on performance.

## 5. Technical Implementation
See `CLAUDE.md` and `docs/02_Tech_Spec.md` for the complete implementation architecture.

## 6. Component Implementation
This section lists every component required to build this feature. Build them in order: Primitives -> Composites -> Layouts.

### Tier 0: Primitives
- Button
- Card
- Icon
- Text
- Banner

### Tier 1: Composites
- `PortfolioHeader` (displaying virtual balance)
- `TradeExecutionPanel` (for simulated trades)
- `CompetitionLeaderboard`

### Tier 2: Layouts
- `DemoModeScreenLayout`
- `HeaderWithDemoBanner`
