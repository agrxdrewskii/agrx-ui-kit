# PRD: 14_Referral_Program

## 1. Overview
The Referral Program is a growth-oriented feature designed to incentivize user acquisition by rewarding both existing and new users. When an existing AGRX user refers a friend, both parties receive a €10 trading credit upon the new user's successful onboarding and minimum deposit. This program aims to leverage network effects and word-of-mouth marketing to accelerate user base expansion and increase brand loyalty.

## 2. User Stories
- As a User, I want to easily share a referral link with my friends so that we can both earn trading credits.
- As a New User, I want to use a referral code during signup to receive a welcome bonus.
- As an Admin, I want to track the performance of the referral program to measure its effectiveness.

## 3. Scope
### In Scope
- Generation of a unique referral link/code for each user.
- Sharing the referral link/code through various channels (social media, messaging apps).
- Tracking of referral sign-ups and conversions.
- Automated distribution of €10 trading credit to both the referrer and the referred user upon successful referral.
- A dedicated section in the user profile to track referral status and earnings.

### Out of Scope
- Tiered or multi-level referral rewards.
- Gamified leaderboards for referrals.
- Customizable referral rewards.

## 4. Functional Requirements
- **FR-1: Referral Code Generation**
  - AC-1.1: Each user must have a unique, shareable referral code and link accessible from their profile.
  - AC-1.2: The referral link should direct new users to the AGRX app download page or registration page.
- **FR-2: Referral Redemption**
  - AC-2.1: New users must be able to enter a referral code during the registration process.
  - AC-2.2: The system must validate the referral code and associate the new user with the referrer.
- **FR-3: Reward Distribution**
  - AC-3.1: Upon the referred user making their first deposit of at least €5, both the referrer and the referred user will automatically receive a €10 trading credit.
  - AC-3.2: Users should receive a notification when they receive a referral bonus.
- **FR-4: Referral Tracking**
  - AC-4.1: Users should be able to see a history of their successful referrals and total earnings from the program.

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
- `ReferralCodeDisplay`
- `ShareButtons`
- `ReferralHistoryList`

### Tier 2: Layouts
- `ReferralProgramScreenLayout`
