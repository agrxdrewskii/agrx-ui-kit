# PRD: 01_Account_Management

## 1. Overview
Account Management is the foundational feature of the AGRX platform, enabling users to create, secure, and personalize their trading accounts. It encompasses the entire user lifecycle from initial registration and identity verification (KYC) to account security settings and personalization options like language and theme preferences. A seamless and secure onboarding experience is critical for building user trust and facilitating a smooth transition into the core trading functionalities of the platform.

## 2. User Stories
- As a new user, I want to register for an account in under 60 seconds so that I can start using the app quickly.
- As a new user, I want to verify my identity using my Greek ID so that I can comply with regulations and secure my account.
- As a user, I want to link my bank account, and use my card or mobile payment options to easily deposit funds.
- As a security-conscious user, I want to enable two-factor authentication (2FA) via TOTP or SMS to protect my account from unauthorized access.
- As a new user, I want a guided onboarding process to help me choose between a demo or live account and a simple or advanced interface.
- As a user, I want to choose between light, dark, and OLED-black themes to personalize my viewing experience.
- As a user, I want to switch between Greek and English languages so that I can use the app in my preferred language.

## 3. Scope
### In Scope
- User registration with a single-field-per-screen flow.
- Greek ID verification (KYC) with asynchronous approval.
- Bank account linking, card deposits, and mobile payments.
- Two-factor authentication (2FA) using TOTP or SMS.
- Guided onboarding for account type (demo vs. live) and complexity (simple vs. advanced).
- Theme selection (light, dark, OLED-black).
- Language selection (Greek and English).
- Minimum deposit of €5.
- Display of trust messaging (banking partner, HDIGF deposit protection).

### Out of Scope
- Support for non-Greek identification documents.
- Advanced account settings beyond language, theme, and security.
- Corporate or institutional account types.
- Withdrawal functionality (covered in a separate feature).

## 4. Functional Requirements
- **FR-1: User Registration**
  - AC-1.1: The registration flow must present one input field per screen (e.g., email, password, phone number).
  - AC-1.2: The entire registration process must be completable in under 60 seconds.
- **FR-2: Identity Verification (KYC)**
  - AC-2.1: Users must be able to upload a picture of their Greek ID for verification.
  - AC-2.2: The system must provide feedback on the status of the verification (pending, approved, rejected).
- **FR-3: Fund Deposits**
  - AC-3.1: Users must be able to link a bank account.
  - AC-3.2: Users must be able to make deposits using a credit/debit card and mobile payment options.
  - AC-3.3: The system must enforce a minimum deposit amount of €5.
- **FR-4: Two-Factor Authentication (2FA)**
  - AC-4.1: Users must be able to enable 2FA via a TOTP app (e.g., Google Authenticator) or SMS.
  - AC-4.2: Once enabled, users must be prompted for a 2FA code upon login.
- **FR-5: Onboarding and Personalization**
  - AC-5.1: New users must be guided through a setup process to select their account type (demo/live) and interface complexity (simple/advanced).
  - AC-5.2: Users must be able to select their preferred language (Greek/English) and theme (light/dark/OLED-black) in the account settings.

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
- Spinner
- Switch

### Tier 1: Composites
- `FormField` (combines Text label and Input)
- `LanguageSelector`
- `ThemeSelector`
- `SecurityOption` (for 2FA)

### Tier 2: Layouts
- `OnboardingScreenLayout`
- `SettingsScreenLayout`
- `SingleFieldLayout` (for registration)
