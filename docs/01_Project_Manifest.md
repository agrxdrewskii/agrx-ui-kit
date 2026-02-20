# AGRX Project Manifest

**Version:** 2.0
**Date:** 2026-02-14

## 1. Project Goal

To build a high-performance, visually refined, and feature-rich mobile trading application for iOS and Android using React Native. The application, AGRX, will adhere to a strict **iOS Native Pro** design philosophy, prioritizing clarity, deference to content, and a premium, tech-focused aesthetic inspired by Apple's Human Interface Guidelines. It will offer spot, options, and futures trading with a focus on user engagement, gamification, and social features.

## 2. Core Technology Stack

| Category | Technology | Rationale |
| :--- | :--- | :--- |
| **Framework** | React Native (Fabric) | Cross-platform native development. |
| **Build/SDK** | Expo SDK 54+ | Managed workflow, robust tooling, OTA updates. |
| **Navigation** | Expo Router v6 | File-based routing, deep linking, and native performance. |
| **Styling** | Unistyles 3.0 | High-performance, token-based, themeable styling. |
| **UI Primitives** | `rn-primitives` | Unstyled, accessible building blocks for a custom UI. |
| **State (Client)** | Zustand | Simple, fast, and scalable global UI state management. |
| **State (Server)** | TanStack Query | Caching, real-time sync, and data fetching. |
| **Animation** | Reanimated 3 | Performant, UI-thread animations. |

## 3. Build Order

This is the official, dependency-driven build order. Features **must** be implemented in this sequence. All corresponding PRDs are located in the `/prds` directory.

| # | Layer | Feature | PRD Location |
| :--- | :--- | :--- | :--- |
| **P0** | **Foundation** | | |
| 01 | | Account Management & Onboarding | `P0_Foundation/01_Account_Management.md` |
| 02 | | Design System & Theming | `P0_Foundation/02_Design_System.md` |
| 03 | | Simple/Advanced Mode Toggle | `P0_Foundation/03_Simple_Advanced_Toggle.md` |
| **P0** | **Core Trading** | | |
| 04 | | Market Data & Charts | `P0_Core_Trading/04_Market_Data.md` |
| 05 | | Stock Trading (Spot) | `P0_Core_Trading/05_Stock_Trading.md` |
| 06 | | Options Trading | `P0_Core_Trading/06_Options_Trading.md` |
| 07 | | Futures Trading | `P0_Core_Trading/07_Futures_Trading.md` |
| 08 | | Portfolio Management | `P0_Core_Trading/08_Portfolio_Management.md` |
| **P0** | **Engagement** | | |
| 09 | | Demo Mode | `P0_Engagement/09_Demo_Mode.md` |
| 10 | | Gamification System | `P0_Engagement/10_Gamification.md` |
| 11 | | P&L Share Cards | `P0_Engagement/11_PL_Share_Cards.md` |
| 12 | | Community Feed | `P0_Engagement/12_Community_Feed.md` |
| 13 | | Live Market Events | `P0_Engagement/13_Live_Market_Events.md` |
| **P0** | **Growth** | | |
| 14 | | Referral Program | `P0_Growth/14_Referral_Program.md` |
| 15 | | Responsible Trading | `P0_Growth/15_Responsible_Trading.md` |
| 16 | | Notification System | `P0_Growth/16_Notification_System.md` |
| **P1** | **Post-Launch** | | |
| 17 | | Copy Trading | `P1_Post_Launch/17_Copy_Trading.md` |
| 18 | | Learn & Earn | `P1_Post_Launch/18_Learn_Earn.md` |
| 19 | | Curated Portfolios | `P1_Post_Launch/19_Curated_Portfolios.md` |
| 20 | | Competitions | `P1_Post_Launch/20_Competitions.md` |
| **EVO**| **Evolution** | | |
| 21 | | Options Strategy Builder | `EVO_Evolution/21_Options_Strategy_Builder.md` |
| 22 | | Trading Ladder | `EVO_Evolution/22_Trading_Ladder.md` |
| 23 | | Research Center | `EVO_Evolution/23_Research_Center.md` |
| 24 | | API Integrations | `EVO_Evolution/24_API_Integrations.md` |
