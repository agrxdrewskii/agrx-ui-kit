# PRD: 02_Design_System

## 1. Overview
A consistent and responsive Design System is crucial for AGRX to establish a strong brand identity, enhance usability, and create an engaging user experience. This system will govern the application's visual language, from colors and typography to component behavior. A key innovation is the dynamic color system that responds to real-time market changes, providing users with immediate, intuitive feedback on their investments and the overall market sentiment. This creates a more immersive and emotionally resonant trading environment.

## 2. User Stories
- As a trader, I want to see the app's colors change with the market's direction (green for up, red for down) so that I can instantly gauge the market sentiment at a glance.
- As a user, I want to experience subtle, rewarding animations when I make a profitable trade or reach a milestone so that the experience feels more engaging and celebratory.
- As a user, I want key financial numbers to be displayed in bold, clear typography so that I can read critical information without strain.
- As a user, I want to be able to choose between light, dark, and a true black (OLED) theme so that I can customize the app for my visual comfort and device type.
- As a new user, I want the app to suggest a dark theme by default, as it is often easier on the eyes during extended use.

## 3. Scope
### In Scope
- A dynamic color system that changes UI accents based on market state (positive/negative).
- A set of celebration animations for positive user achievements (e.g., profitable trades).
- A defined typography scale with bold styling for important numerical data.
- Three user-selectable themes: Light, Dark, and OLED-black.
- A default recommendation for the Dark theme during user onboarding.
- Card components designed with a subtle depth to indicate interactivity.

### Out of Scope
- Sound effects or haptic feedback.
- Custom app icons for different themes.
- User-customizable color palettes beyond the three defined themes.
- Advanced animation physics or user-configurable animation settings.

## 4. Functional Requirements
- **FR-1: Dynamic Color System**
  - AC-1.1: The UI accent colors (e.g., glows, highlights, chart colors) must dynamically shift to a green hue when the relevant market data (e.g., portfolio value, stock price) is positive or has increased.
  - AC-1.2: The UI accent colors must dynamically shift to a red hue when the relevant market data is negative or has decreased.

- **FR-2: Theming Engine**
  - AC-2.1: The user must be able to select one of three themes (Light, Dark, OLED-black) from the app's settings.
  - AC-2.2: The selected theme must be applied consistently across all screens and components of the application.
  - AC-2.3: During the initial onboarding flow, the user will be prompted to select a theme, with "Dark" presented as the recommended option.

- **FR-3: Component Styling**
  - AC-3.1: All card-based components must have a visual treatment (e.g., shadow, subtle gradient) that gives them a sense of depth and affords tappability.
  - AC-3.2: Key numerical figures, such as prices, percentage changes, and portfolio values, must be rendered using a bold font weight to ensure they are prominent and easily readable.

- **FR-4: Celebration Animations**
  - AC-4.1: The system must trigger a brief, non-intrusive celebration animation upon the successful execution of a profitable trade or the achievement of a significant milestone (e.g., portfolio all-time high).
  - AC-4.2: Animations should be tasteful and not obstruct the user from performing their next action.

## 5. Technical Implementation
See `CLAUDE.md` and `docs/02_Tech_Spec.md` for the complete implementation architecture.

## 6. Component Implementation
This section lists every component required to build this feature. Build them in order: Primitives -> Composites -> Layouts.

### Tier 0: Primitives
- **ColorPalette:** Defines the color tokens for all three themes (Light, Dark, OLED) and the dynamic market states (green, red).
- **Typography:** Defines the font families, sizes, and weights for all text elements, including the bold style for key numbers.
- **Icon:** A library of icons used throughout the application.
- **Card:** A base component with the defined depth and shadow styles.
- **Animation:** A set of pre-defined animation curves and effects for celebrations.

### Tier 1: Composites
- **ThemedButton:** A button that correctly applies colors from the active `ColorPalette`.
- **MarketStateIndicator:** A component (e.g., a glowing border or background) that takes a positive or negative state and applies the correct color from the `ColorPalette`.
- **TappableCard:** An instance of the `Card` primitive wrapped with touch handlers and visual feedback on press.
- **CelebrationEffect:** A component that triggers a specific `Animation` when activated.

### Tier 2: Layouts
- **ThemedScreenLayout:** A top-level container that provides the background color and text color for the current theme, ensuring all child components inherit the correct styles.
- **DashboardCardLayout:** A layout that arranges `TappableCard` components in a visually appealing grid or list for the main dashboard.
