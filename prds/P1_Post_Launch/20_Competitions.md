# PRD: 20_Competitions

## 1. Overview
The Competitions feature introduces a competitive and social layer to the AGRX platform. It allows users to participate in monthly trading competitions for prizes, practice in risk-free demo mode competitions, and create private leagues with friends to foster engagement and friendly rivalry. This feature aims to increase user activity, retention, and acquisition by making trading more engaging and social.

## 2. User Stories
- As a competitive trader, I want to participate in monthly trading competitions to win prizes and test my strategies against others.
- As a new user, I want to join demo mode competitions to learn how to trade and compete without risking real money.
- As a social user, I want to create a private trading league with my friends to see who can achieve the best returns.

## 3. Scope
### In Scope
- Monthly trading competitions with prizes.
- Competitions available in demo mode.
- Private "Friends Leagues" with invitations sent via WhatsApp.
- Simple leaderboards for friends leagues based on portfolio performance.

### Out of Scope
- Real-time, in-app leaderboards for public competitions (will be announced at the end).
- Complex, multi-factor scoring systems.
- Automated prize fulfillment and distribution.
- Competitions focused on specific asset classes (e.g., options-only).

## 4. Functional Requirements
- **FR-1: Public Trading Competitions**
  - AC-1.1: A dedicated section in the app shall display all available public competitions.
  - AC-1.2: Each competition must have a clear title, duration (start and end date), and a description of the rules and prizes.
  - AC-1.3: Users must be able to join a competition with a single tap.

- **FR-2: Demo Mode Competitions**
  - AC-2.1: Competitions that can be entered using a demo account must be clearly marked.
  - AC-2.2: The user interface must clearly distinguish between being in a live-money competition and a demo-money competition.

- **FR-3: Friends Leagues**
  - AC-3.1: A user can create a private league for their friends.
  - AC-3.2: The creator can set the name and duration of the league.
  - AC-3.3: A unique invitation link is generated that can be shared via WhatsApp or other messaging apps.
  - AC-3.4: A simple leaderboard will be available within each league, ranking members by their portfolio's percentage gain.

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
- `CompetitionCard`
- `LeaderboardRow`
- `InviteFriendButton`

### Tier 2: Layouts
- `CompetitionsListLayout`
- `LeagueDetailLayout`
