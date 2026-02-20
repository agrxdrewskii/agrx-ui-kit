// src/types/router.d.ts
// Expo Router typed routes — eliminates all `as any` casts on router.push()
//
// This declares the valid route paths so TypeScript accepts them without casts.
// Regenerate this file if you add/remove routes in app/.

import type { LinkProps } from 'expo-router';

declare module 'expo-router' {
  type StaticRoutes =
    | '/'
    | '/(tabs)'
    | '/(tabs)/portfolio'
    | '/(tabs)/trade'
    | '/(tabs)/more'
    | '/api-settings'
    | '/community'
    | '/competitions'
    | '/copy-trading'
    | '/curated-portfolios'
    | '/demo'
    | '/events'
    | '/futures'
    | '/gamification'
    | '/leader-profile'
    | '/league-detail'
    | '/learn'
    | '/learn-module'
    | '/login'
    | '/market-data'
    | '/notification-settings'
    | '/notifications'
    | '/onboarding'
    | '/options'
    | '/portfolio-detail'
    | '/referral'
    | '/register-confirm-password'
    | '/register-email'
    | '/register-password'
    | '/register-terms'
    | '/research'
    | '/responsible-trading'
    | '/settings'
    | '/share-card'
    | '/strategy-builder'
    | '/strategy-templates'
    | '/trade-execute'
    | '/trading-ladder';

  type DynamicRouteTemplate = never;

  export interface TypedRouter {
    push: (href: StaticRoutes | { pathname: StaticRoutes; params?: Record<string, string> }) => void;
    replace: (href: StaticRoutes | { pathname: StaticRoutes; params?: Record<string, string> }) => void;
    back: () => void;
  }
}
