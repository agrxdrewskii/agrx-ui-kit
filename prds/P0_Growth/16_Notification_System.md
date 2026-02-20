# PRD: Notification System

## 1. Overview
A core component of the AGRX platform, the Notification System is designed to proactively inform users about critical account activities, significant market movements, and other timely events. By delivering relevant alerts via push notifications and a centralized in-app hub, the system enhances user engagement, facilitates better risk management, and ensures traders have the immediate information required to make educated decisions and stay connected to their portfolios.

## 2. User Stories
- As a trader, I want to receive immediate push notifications for my price alerts so that I can capitalize on market movements without constantly watching the charts.
- As a futures trader, I want to be alerted about margin warnings so that I can manage my collateral and prevent the liquidation of my positions.
- As an investor, I want to be notified when dividends are credited to my account so that I can track my investment returns.
- As a user, I want to get notifications for key market events, like the daily open and close, so that I can stay informed about the trading day's rhythm.
- As a trader, I want to be updated on the status of my orders (e.g., filled, canceled) so that I can track my execution history.
- As a new user, I want to be notified once my account verification is approved so that I can fund my account and begin trading.
- As any user, I want a consolidated in-app notification center so that I can review a history of all my alerts and messages in one place.

## 3. Scope
### In Scope
- Push and in-app notifications for user-configured price alerts.
- Push and in-app notifications for critical margin warnings related to futures trading.
- Push and in-app notifications for dividend payment confirmations.
- Push notifications for major market events, specifically the daily market open and close.
- Push and in-app notifications for changes in order status (e.g., executed, failed, canceled).
- Push and in-app notifications for account status updates, such as KYC verification approval.
- A dedicated in-app notification center that archives all user-facing notifications.
- User settings to enable or disable different categories of notifications.

### Out of Scope
- Notifications delivered via email or SMS (2FA messages are separate).
- Social-related notifications such as likes, comments, or new followers.
- Promotional or marketing-focused push notifications.
- Notifications related to the 'Learn & Earn' or referral programs.

## 4. Functional Requirements
- **FR-1: Price Alert Notifications**
  - AC-1.1: When a stock's price crosses a user-defined target, a push notification must be sent to the user's device within 5 seconds.
  - AC-1.2: The notification content must clearly state the asset name, the target price, and the current price.
  - AC-1.3: A corresponding entry must be created in the in-app notification center.

- **FR-2: Margin Call Notifications**
  - AC-2.1: When a user's margin level for futures positions falls into a warning state (e.g., below 50%), a push notification must be sent immediately.
  - AC-2.2: The notification must clearly state it is a 'Margin Warning' and urge the user to add funds or reduce positions.
  - AC-2.3: A corresponding entry must be created in the in-app notification center with high priority.

- **FR-3: Order Status Notifications**
  - AC-3.1: When a user's trade order is successfully executed (filled), a push notification must be sent.
  - AC-3.2: The notification must include the asset, quantity, and execution price.
  - AC-3.3: A corresponding entry must be created in the in-app notification center.

- **FR-4: In-App Notification Center**
  - AC-4.1: The application must feature a notification center, accessible from the main navigation, that displays a chronological list of all past notifications.
  - AC-4.2: Each item in the list must show the notification title, a short summary, and a timestamp.
  - AC-4.3: Unread notifications must be visually distinguished from read ones (e.g., with a dot).

- **FR-5: Notification Settings**
  - AC-5.1: Users must be able to access a settings screen to manage their notification preferences.
  - AC-5.2: The settings must provide individual toggles to enable/disable categories: 'Price Alerts', 'Account Updates', 'Order Status', and 'Market Events'.

## 5. Technical Implementation
See `CLAUDE.md` and `docs/02_Tech_Spec.md` for the complete implementation architecture.

## 6. Component Implementation
This section lists every component required to build this feature. Build them in order: Primitives -> Composites -> Layouts.

### Tier 0: Primitives
- `Icon`: Used for notification types (e.g., bell, warning sign).
- `Text`: For displaying notification titles and content.
- `Card`: The base container for each notification item in the center.
- `Badge`: To show the count of unread notifications.
- `ToggleSwitch`: For the notification settings screen.

### Tier 1: Composites
- `NotificationItem`: A component combining an Icon, Text, and timestamp for display in the notification center list.
- `NotificationSettingsRow`: A component combining Text and a ToggleSwitch for a single setting option.

### Tier 2: Layouts
- `NotificationCenterLayout`: A screen layout that lists all `NotificationItem` components in a scrollable view.
- `SettingsLayout`: A standard layout for presenting the list of `NotificationSettingsRow` components.
