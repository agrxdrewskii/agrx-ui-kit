# PRD: P&L Share Cards

## 1. Overview

The P&L Share Cards feature allows users to generate and share visually appealing cards that showcase their trading performance, portfolio milestones, and other achievements. This feature is crucial for AGRX as it drives organic user growth and engagement by tapping into social proof and the desire for recognition. By making it easy and attractive for users to share their successes, we turn our user base into a viral marketing engine, building a strong community and brand presence across social platforms.

## 2. User Stories

- As a trader, I want to share a card of my profitable trade so that I can celebrate my success with my friends.
- As an investor, I want to share a card showing my portfolio's all-time high so that I can showcase my long-term performance.
- As a new user, I want to see verified P&L cards from other users so that I can trust the platform and be inspired to trade.
- As a community member, I want to share my unlocked achievements and dividend receipts so that I can engage with others on the platform.

## 3. Scope

### In Scope

- Generation of four types of shareable cards: Trade P&L, Portfolio P&L, Milestone, and Dividend.
- A minimum of three distinct visual templates/themes for the cards at launch.
- User customization options, including toggling data visibility (e.g., hiding exact amounts), adding custom text, and selecting a dynamic background.
- A non-removable AGRX logo and branding on every card.
- A unique QR code and/or deep link embedded in each card that directs back to the AGRX app.
- Anti-fraud measures, including a unique card ID and a verification hash to confirm authenticity.
- Sharing functionality for various platforms: Instagram Stories (9:16 aspect ratio), WhatsApp, Facebook, X (formerly Twitter), the internal AGRX community feed, and direct PNG image download.
- Automatic trigger points for suggesting a share card, such as closing a profitable trade, reaching a portfolio all-time high, unlocking an achievement, or receiving a dividend.

### Out of Scope

- Sharing of losses or negative P&L.
- Live, auto-updating P&L data embedded in the shared image; the card is a static snapshot.
- Advanced image editing tools beyond the specified customizations.
- Video or animated share cards.
- Sharing to platforms not explicitly listed in the "In Scope" section.

## 4. Functional Requirements

- **FR-1: Card Generation**
  - AC-1.1: The system must be able to generate four distinct card types: Trade P&L, Portfolio P&L, Milestone, and Dividend.
  - AC-1.2: Each card must be generated with the correct data corresponding to the trigger event (e.g., a specific trade's profit, the portfolio's current value).
  - AC-1.3: Users must be able to choose from at least three different visual templates.

- **FR-2: Card Customization**
  - AC-2.1: Users must have the option to add a short custom text message to the card.
  - AC-2.2: Users must be able to toggle the visibility of sensitive data points (e.g., show percentage gain instead of absolute monetary value).
  - AC-2.3: The card must prominently and permanently display the AGRX logo.

- **FR-3: Sharing and Verification**
  - AC-3.1: The system must provide options to share the generated card to Instagram Stories, WhatsApp, Facebook, X, the AGRX feed, or download it as a PNG.
  - AC-3.2: The output for Instagram Stories must be correctly formatted in a 9:16 aspect ratio.
  - AC-3.3: Each card must include a unique, verifiable identifier (e.g., a QR code or deep link) to prevent forgery and link back to the app.

- **FR-4: Trigger Points**
  - AC-4.1: The app must automatically prompt the user to share a card upon the successful closing of a profitable trade.
  - AC-4.2: A prompt to share must appear when a user's portfolio reaches a new all-time high.
  - AC-4.3: Prompts should be triggered upon unlocking a significant milestone/achievement or receiving a dividend payment.

## 5. Technical Implementation

See `CLAUDE.md` and `docs/02_Tech_Spec.md` for the complete implementation architecture.

## 6. Component Implementation

This section lists every component required to build this feature. Build them in order: Primitives -> Composites -> Layouts.

### Tier 0: Primitives

- `Button`: For actions like "Share," "Customize," "Download."
- `Card`: The base container for the shareable content.
- `Icon`: For social media logos, QR codes, and other UI elements.
- `Text`: For displaying all textual information (P&L data, user messages, branding).
- `Toggle`: For switching data visibility.
- `Input`: For custom user text.

### Tier 1: Composites

- `ShareCardTemplate`: A component that takes in data and a theme and renders a specific card layout.
- `CustomizationPanel`: A UI element containing controls for toggling data, adding text, and changing themes.
- `ShareSheet`: A native-style sheet that presents the different sharing options (apps, download).

### Tier 2: Layouts

- `ShareCardPreviewScreen`: A layout that displays the generated card and the customization panel, allowing the user to finalize the card before sharing.
- `ShareSuccessModal`: A modal dialog that confirms the share action was completed and encourages further engagement.
