_# AGRX React Native Technical Specification: iOS Native Pro Architecture_

**Version:** 3.0
**Date:** 2026-02-14
**Author:** Manus AI

## 1. Overview

This document provides a detailed technical specification for implementing the user interface (UI) of the AGRX React Native mobile application. It outlines the **iOS Native Pro architecture**, which combines a high-performance styling engine with a custom library of headless components to create a premium, data-centric, and intuitive trading app that feels native to the iOS ecosystem.

### 1.1. Guiding Principles

- **Clarity & Precision:** The UI is clean, legible, and unambiguous. All technology choices prioritize clarity and deference to the content.
- **Performance First:** The UI must be exceptionally fast and responsive. The stack is built on React Native's Fabric architecture and high-performance libraries.
- **Native Feel:** The app should feel like a first-party iOS application. We embrace familiar iOS patterns for navigation, controls, and layout.
- **Developer Experience:** The stack is modern, maintainable, and scalable, with clear patterns for theming, state management, and component creation.

## 2. Core Architecture

The UI architecture is composed of three primary layers:

1.  **Styling Engine:** Provides the foundation for theming and applying styles to components.
2.  **Headless Primitives:** A core set of unstyled, accessible components that serve as the building blocks for the custom UI.
3.  **Custom Component Library:** The AGRX-specific UI library, built on top of the primitives and styling engine, adhering to the iOS Native Pro aesthetic.

### 2.1. Styling Engine: Unistyles 3.0

**Unistyles** is the sole styling solution. Its C++ core provides near-native performance, eliminating the runtime overhead of traditional CSS-in-JS libraries.

**Key Features to be Utilized:**

- **Token-Based Theming:** All design properties are defined as tokens in `src/theme/tokens/`.
- **Zero-Cost Theme Switching:** `UnistylesRuntime.setTheme()` allows for instant theme changes (Light, Dark, OLED).
- **Adaptive Themes:** Automatic theme switching based on OS preference.
- **Variants:** For creating complex component styles with multiple states.

### 2.2. Headless Primitives: rn-primitives

We build our components from a foundation of unstyled, accessible primitives from the **`rn-primitives`** library. This gives us complete control over the look and feel.

### 2.3. Custom Component Library

A custom component library in `src/components/` brings the AGRX brand to life. It is divided into two tiers:

-   **Primitives (`src/components/primitives`):** The most basic, reusable building blocks (e.g., `Button`, `Card`, `Input`, `Text`).
-   **Composites (`src/components/composites`):** More complex components assembled from primitives to serve specific feature needs (e.g., `PortfolioHeader`, `OrderForm`).

## 3. Project Setup & Configuration

### 3.1. Environment Requirements

- **React Native:** >= 0.81.0
- **Expo SDK:** 54
- **New Architecture (Fabric):** Enabled (mandatory for Unistyles 3.0)

### 3.2. Key Dependencies

| Category | Library | Version |
| :--- | :--- | :--- |
| **Styling** | `react-native-unistyles` | `~3.0` |
| **Primitives** | `@rn-primitives/*` | `latest` |
| **Navigation** | `expo-router` | `~6.0` |
| **State** | `zustand` | `~5.0` |
| | `@tanstack/react-query` | `~5.90` |
| **Animation** | `react-native-reanimated` | `~4.2` |
| | `react-native-gesture-handler` | `~2.30` |
| **UI (Complex)** | `@gorhom/bottom-sheet` | `~5.2` |
| | `react-native-wagmi-charts` | `latest` |
| | `victory-native` | `latest` |
| | `react-native-svg` | `~15.15` |
| **Storage** | `react-native-mmkv` | `~4.1` |

### 3.3. Folder Structure

```
agrx/
├── app/              # Expo Router file-based routing (e.g., app/(tabs)/home.tsx)
├── src/
│   ├── components/   # UI components (primitives, composites, layouts)
│   ├── hooks/        # Shared custom hooks
│   ├── stores/       # Zustand stores & TanStack Query hooks
│   ├── services/     # API clients, WebSocket managers
│   ├── theme/        # Unistyles configuration and tokens
│   └── ...
├── assets/
└── ...
```

### 3.4. Unistyles Configuration

The full configuration, including all tokens and theme objects for the **iOS Native Pro** aesthetic, is defined in **`docs/03_Design_System_Guide.md`**. That document is the single source of truth for all styling information.

## 4. State Management

- **Zustand:** For **client-side UI state only**.
  - `useThemeStore`: Manages the current theme (`light`, `dark`, `oled`).
  - `useModeStore`: Toggles the Simple/Advanced mode.

- **TanStack Query (React Query):** For all **server-side state**. It will handle:
  - Fetching and caching all API data (portfolio, market data, user profile).
  - Real-time updates via WebSocket integration.
  - Automatic background refetching and data synchronization.

## 5. Navigation

- **Expo Router v6** is used for all navigation, leveraging its file-based system.
- A **Bottom Tab Navigator** (`app/(tabs)/_layout.tsx`) is the primary navigation structure.
- Each tab contains a **Stack Navigator** to handle nested screens.
- Modals and sheets (like the trading panel) will be presented using stack navigators with `presentation: 'modal'` or `@gorhom/bottom-sheet`.

## 6. Implementation Workflow

1.  **Setup:** The project is already initialized, and all critical issues have been resolved.
2.  **Theming:** The Unistyles configuration is complete and defined in the Design System Guide.
3.  **Core Components:** Build components as needed for each feature, following the PRDs and the iOS Native Pro design system.
4.  **Feature Slices:** Develop features one by one according to the build order in the Project Manifest.
5.  **Integration:** Connect components to Zustand stores for UI state and TanStack Query hooks for server data.

This specification provides a robust and scalable foundation for building the AGRX React Native application, ensuring both a high-quality, native-feeling user experience and a clean, maintainable codebase.
