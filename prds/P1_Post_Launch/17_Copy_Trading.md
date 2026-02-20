# PRD: Copy Trading (AGRX Leaders)

## 1. Overview
Copy Trading, also known as AGRX Leaders, allows users to automatically replicate the trades of verified, top-performing Greek traders. This feature is designed to lower the barrier to entry for inexperienced users, enabling them to participate in the market by leveraging the expertise of seasoned investors. It aims to build confidence and drive engagement by providing a clear path to potentially successful trading strategies.

## 2. User Stories
- As a new investor, I want to follow and copy the trades of experienced traders so that I can learn from their strategies and potentially earn profits without needing deep market knowledge.
- As a busy professional, I want to automate my trading by copying a trusted leader so that I can stay active in the market without constant monitoring.
- As an experienced trader, I want to become a verified leader so that I can build a following and earn a reputation within the AGRX community.

## 3. Scope
### In Scope
- A curated list of verified top Greek traders (AGRX Leaders).
- Leader profiles displaying historical performance, a risk score, current portfolio holdings, and the number of followers.
- A simple, one-tap mechanism for users to start copying a leader.
- Users can specify the total amount of capital to allocate to a single leader.
- An automatic stop-loss threshold that users can configure to limit potential losses from a copied portfolio.
- A dedicated section in the user's portfolio to track the performance of copied trades separately.
### Out of Scope
- Users copying other users who are not verified leaders.
- Social interaction features between leaders and followers (e.g., messaging, comments).
- Pro-rata copying of trades (all trades are copied with a fixed allocation).
- The ability for leaders to set their own fees or revenue share.
- Advanced customization of copy parameters beyond allocation amount and loss threshold.

## 4. Functional Requirements
- **FR-1: View Leaderboard**
  - AC-1.1: The app must display a list of verified AGRX Leaders, sorted by a default metric (e.g., performance or number of copiers).
  - AC-1.2: Each leader in the list must show their username, profile picture, risk score, and recent performance (e.g., 30-day return).
- **FR-2: View Leader Profile**
  - AC-2.1: Tapping a leader on the leaderboard must navigate the user to their detailed profile page.
  - AC-2.2: The profile page must include the leader's historical performance chart, risk score, a brief bio, a list of current holdings, and the number of users copying them.
- **FR-3: Initiate Copy Trading**
  - AC-3.1: The leader's profile page must have a prominent "Copy" button.
  - AC-3.2: Tapping "Copy" must open a bottom sheet where the user can input the amount of capital they wish to allocate.
  - AC-3.3: The user must be able to set a "stop-loss" percentage, which automatically stops copying the leader if the allocated capital drops by that percentage.
  - AC-3.4: A confirmation screen must show the allocated amount and the stop-loss setting before the user confirms the action.
- **FR-4: Manage Copied Portfolio**
  - AC-4.1: The user's portfolio screen must have a dedicated "Copied" tab.
  - AC-4.2: This tab must list all the leaders the user is currently copying, along with the allocated capital and the current P&L for each.
  - AC-4.3: Users must be able to stop copying a leader at any time.
- **FR-5: Automated Trade Execution**
  - AC-5.1: When a leader executes a trade, the system must automatically execute the same trade in the copier's account.
  - AC-5.2: The size of the copied trade must be proportional to the copier's allocated capital relative to the leader's portfolio size.
  - AC-5.3: The system must handle order execution, including market orders and limit orders, as placed by the leader.

## 5. Technical Implementation
See `CLAUDE.md` and `docs/02_Tech_Spec.md` for the complete implementation architecture.

## 6. Component Implementation
This section lists every component required to build this feature. Build them in order: Primitives -> Composites -> Layouts.

### Tier 0: Primitives
- `Button`
- `Card`
- `Icon`
- `Text`
- `Input`
- `Avatar`
- `Chart`
- `List`
- `ListItem`
- `BottomSheet`

### Tier 1: Composites
- `LeaderboardItem`
- `PerformanceChart`
- `RiskScoreIndicator`
- `AllocationInput`
- `CopiedPositionItem`

### Tier 2: Layouts
- `LeaderboardScreenLayout`
- `LeaderProfileLayout`
- `CopyTraderConfirmationLayout`
