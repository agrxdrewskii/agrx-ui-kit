// src/theme/tokens/sizes.ts
// AGRX Size Tokens v1 — Standardized component dimensions
//
// These replace the ~287 hardcoded width/height values scattered across components.
// All values follow the 4pt grid where possible.
// Touch targets meet Apple HIG minimum (44pt).

export const sizes = {
  // ── Icons ──
  iconXs: 12, // Inline indicators, status dots
  iconSm: 16, // Small inline icons (chevrons, close)
  iconMd: 20, // Default icon size (list items, buttons)
  iconLg: 24, // Prominent icons (nav, section headers)
  iconXl: 32, // Large feature icons (empty states, onboarding)

  // ── Avatars ──
  avatarXs: 24, // Tiny avatar (inline mentions, stacked)
  avatarSm: 32, // Small avatar (list items, comments)
  avatarMd: 40, // Default avatar (watchlist rows, profiles)
  avatarLg: 56, // Large avatar (profile headers, leader cards)
  avatarXl: 72, // Hero avatar (profile screen, onboarding)

  // ── Touch Targets ──
  touchTarget: 44, // Apple HIG minimum touch target
  touchTargetSm: 36, // Compact touch target (toolbars, dense lists)
  touchTargetLg: 52, // Large touch target (quick actions, FAB)

  // ── Controls ──
  buttonHeight: 48, // Standard button height
  buttonHeightSm: 36, // Compact button (inline, toolbar)
  buttonHeightLg: 56, // Large button (CTAs, onboarding)
  inputHeight: 48, // Standard input height
  chipHeight: 32, // Filter chips, tags
  tabHeight: 44, // Tab bar item height

  // ── Indicators ──
  statusDot: 6, // Online/offline status dot
  badgeDot: 8, // Notification badge dot
  progressBar: 6, // Progress bar track height

  // ── Sparklines & Charts ──
  sparklineHeight: 32, // Inline sparkline chart height
  sparklineWidth: 56, // Inline sparkline chart width (watchlist)

  // ── Layout ──
  maxContentWidth: 600, // Max content width on tablets (centered)
  sidebarWidth: 320, // Desktop sidebar panel width
  panelWidth: 380, // Desktop detail panel width

  // ── Specialized ──
  skeletonWidth: 200, // Skeleton loading placeholder width
  keypadButton: 70, // Numeric keypad button size
  keypadButtonHeight: 60, // Numeric keypad button height
} as const;
