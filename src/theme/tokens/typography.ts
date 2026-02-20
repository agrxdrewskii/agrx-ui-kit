// src/theme/tokens/typography.ts
// AGRX Typography Tokens v7 — Inter + JetBrains Mono
// Inter: Greek + Latin, 5 loaded weights (300-700)
// JetBrains Mono: Greek + Latin, 3 loaded weights (400-600), for financial data

export const fontFamily = {
  // ── Inter (proportional — UI text) ──
  bold:      'Inter_700Bold',
  semiBold:  'Inter_600SemiBold',
  medium:    'Inter_500Medium',
  regular:   'Inter_400Regular',
  light:     'Inter_300Light',

  // ── JetBrains Mono (monospace — prices, P&L, quantities, timestamps) ──
  mono:         'JetBrainsMono_400Regular',
  monoMedium:   'JetBrainsMono_500Medium',
  monoSemiBold: 'JetBrainsMono_600SemiBold',
} as const;

export const typography = {
  // EXISTING — all 11 variants preserved exactly
  largeTitle: { fontFamily: fontFamily.bold,     fontSize: 34, lineHeight: 41 },
  title1:     { fontFamily: fontFamily.bold,     fontSize: 28, lineHeight: 34 },
  title2:     { fontFamily: fontFamily.bold,     fontSize: 22, lineHeight: 28 },
  title3:     { fontFamily: fontFamily.semiBold, fontSize: 20, lineHeight: 25 },
  headline:   { fontFamily: fontFamily.semiBold, fontSize: 17, lineHeight: 22 },
  body:       { fontFamily: fontFamily.regular,  fontSize: 17, lineHeight: 22 },
  callout:    { fontFamily: fontFamily.regular,  fontSize: 16, lineHeight: 21 },
  subhead:    { fontFamily: fontFamily.medium,   fontSize: 15, lineHeight: 20 },
  footnote:   { fontFamily: fontFamily.regular,  fontSize: 13, lineHeight: 18 },
  caption1:   { fontFamily: fontFamily.regular,  fontSize: 12, lineHeight: 16 },
  caption2:   { fontFamily: fontFamily.medium,   fontSize: 11, lineHeight: 13 },

  // NEW — large display sizes for hero sections
  display:    { fontFamily: fontFamily.bold,     fontSize: 42, lineHeight: 50 },
  hero:       { fontFamily: fontFamily.bold,     fontSize: 56, lineHeight: 64 },

  // Weight variants — eliminates inline fontWeight overrides
  // Medium (500) — for styles that are Regular (400) by default
  bodyMedium:       { fontFamily: fontFamily.medium,   fontSize: 17, lineHeight: 22 },
  calloutMedium:    { fontFamily: fontFamily.medium,   fontSize: 16, lineHeight: 21 },
  footnoteMedium:   { fontFamily: fontFamily.medium,   fontSize: 13, lineHeight: 18 },
  caption1Medium:   { fontFamily: fontFamily.medium,   fontSize: 12, lineHeight: 16 },

  // SemiBold (600) — for styles that are Regular (400) or Medium (500) by default
  title3SemiBold:   { fontFamily: fontFamily.semiBold, fontSize: 20, lineHeight: 25 }, // same as title3 base
  headlineSemiBold: { fontFamily: fontFamily.semiBold, fontSize: 17, lineHeight: 22 }, // same as headline base
  bodySemiBold:     { fontFamily: fontFamily.semiBold, fontSize: 17, lineHeight: 22 },
  calloutSemiBold:  { fontFamily: fontFamily.semiBold, fontSize: 16, lineHeight: 21 },
  subheadSemiBold:  { fontFamily: fontFamily.semiBold, fontSize: 15, lineHeight: 20 },
  footnoteSemiBold: { fontFamily: fontFamily.semiBold, fontSize: 13, lineHeight: 18 },
  caption1SemiBold: { fontFamily: fontFamily.semiBold, fontSize: 12, lineHeight: 16 },
  caption2SemiBold: { fontFamily: fontFamily.semiBold, fontSize: 11, lineHeight: 13 },

  // Bold (700) — for styles that are not already Bold by default
  title3Bold:       { fontFamily: fontFamily.bold,     fontSize: 20, lineHeight: 25 },
  headlineBold:     { fontFamily: fontFamily.bold,     fontSize: 17, lineHeight: 22 },
  bodyBold:         { fontFamily: fontFamily.bold,     fontSize: 17, lineHeight: 22 },
  calloutBold:      { fontFamily: fontFamily.bold,     fontSize: 16, lineHeight: 21 },
  subheadBold:      { fontFamily: fontFamily.bold,     fontSize: 15, lineHeight: 20 },
  footnoteBold:     { fontFamily: fontFamily.bold,     fontSize: 13, lineHeight: 18 },
  caption1Bold:     { fontFamily: fontFamily.bold,     fontSize: 12, lineHeight: 16 },
  caption2Bold:     { fontFamily: fontFamily.bold,     fontSize: 11, lineHeight: 13 },
} as const;

// NEW — separate tracking/lineHeight scales for compositional use
export const tracking = {
  tightest: -0.8,
  tight:    -0.4,
  normal:   -0.15,
  wide:     0.3,
  widest:   0.8,
} as const;

export const lineHeights = {
  tight:   1.15,
  snug:    1.25,
  normal:  1.4,
  relaxed: 1.6,
  loose:   1.8,
} as const;
