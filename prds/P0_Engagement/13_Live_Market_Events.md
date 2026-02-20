# PRD: 13_Live_Market_Events

## 1. Overview
Live Market Events is a feature designed to keep AGRX users informed and engaged with timely, significant market activities. By providing a centralized hub for events like earnings announcements, dividend schedules, and IPOs, this feature aims to enhance user awareness, drive trading activity, and foster a sense of community around shared market moments. It transforms passive observation into active participation through features like community predictions and timely notifications.

## 2. User Stories
- As a trader, I want to track upcoming earnings announcements so that I can anticipate market volatility and adjust my strategy.
- As an income investor, I want a clear dividend calendar so that I can manage my cash flow and track expected payments.
- As a growth investor, I want to be notified of upcoming IPOs so that I can research and participate in new investment opportunities.
- As a market enthusiast, I want to be alerted to major market milestones so that I can stay connected to the broader market narrative.
- As an active user, I want to receive daily notifications for the market open and close to maintain my trading routine and stay informed.
- As a community member, I want to share my predictions on earnings results to engage with other traders and test my market sentiment.

## 3. Scope
### In Scope
- Countdown timers for major earnings seasons.
- Community polling/predictions for earnings outcomes.
- A calendar view for dividend ex-dates and payment dates.
- Announcements and basic details for upcoming IPOs.
- In-app and push notifications for market open, market close, and other key events.
- Highlighting of significant market milestones (e.g., index all-time highs).

### Out of Scope
- Live-streamed coverage of market events.
- In-depth financial analysis or research reports for events.
- Automated trading based on event triggers.
- Historical event data beyond the last 12 months.
- Coverage of non-ATHEX listed securities' events.

## 4. Functional Requirements

- **FR-1: Earnings Event Center**
  - AC-1.1: The system must display a dedicated section for earnings season, showing a list of upcoming earnings reports for ATHEX-listed companies.
  - AC-1.2: A prominent countdown timer to the start of the main earnings period shall be displayed.
  - AC-1.3: For each major earnings report, users must be able to submit a prediction (e.g., 'Beat', 'Miss') and see aggregated community sentiment.

- **FR-2: Dividend Calendar**
  - AC-2.1: A calendar interface must be available, clearly marking the ex-dividend and payment dates for relevant stocks.
  - AC-2.2: Users must be able to filter the dividend calendar to show only stocks held in their portfolio.

- **FR-3: IPO Announcements**
  - AC-3.1: The system must display a card or banner for upcoming IPOs, visible from the main home or discover feed.
  - AC-3.2: Tapping an IPO announcement must reveal key details, including company name, proposed ticker, date, and price range.

- **FR-4: Market Milestone Alerts**
  - AC-4.1: The system shall generate an in-app notification or feed post when a major index (e.g., FTSE/ATHEX 25) reaches a significant milestone (e.g., new 52-week high, all-time high).

- **FR-5: Market State Notifications**
  - AC-5.1: Users must have the option to subscribe to push notifications for the official market open and market close times.
  - AC-5.2: The notification content should include the current level of the main index (FTSE/ATHEX 25).

## 5. Technical Implementation
See `CLAUDE.md` and `docs/02_Tech_Spec.md` for the complete implementation architecture.

## 6. Component Implementation
This section lists every component required to build this feature. Build them in order: Primitives -> Composites -> Layouts.

### Tier 0: Primitives
- `Card`: Base container for event information.
- `Text`: For displaying all textual information.
- `Icon`: For event types (earnings, dividend, IPO).
- `CountdownTimer`: For displaying time remaining to an event.
- `Button`: For actions like setting reminders or making predictions.
- `NotificationBanner`: For in-app alerts.

### Tier 1: Composites
- `EventCard`: A component combining an icon, title, date, and summary for a single market event.
- `EventCalendarView`: An interactive calendar to display event dates.
- `PredictionPoll`: A component for users to vote on earnings predictions and view results.

### Tier 2: Layouts
- `LiveEventsScreenLayout`: The main screen layout that organizes and displays all event-related components and sections.
