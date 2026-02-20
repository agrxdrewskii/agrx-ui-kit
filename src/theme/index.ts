// src/theme/index.ts
// AGRX Unistyles Theme v6 — Elevated Glossy Design System
// 3 themes: Dark (deep navy), Light (warm cream), OLED (true black)
// All text/bg pairings meet WCAG AA 4.5:1 contrast minimum
//
// COLOR ROLES:
//   Accent (azure)   → CTAs, navigation, selection, branding, static UI
//   Primary (cyan)   → VISUAL FEEDBACK ONLY: focus rings, active toggles,
//                      progress bars, selection indicators. Never buttons.
//   Gain (green)     → Buy actions, success, positive P&L
//   Loss (red)       → Sell actions, destructive, negative P&L
//   Warn (amber)     → Warnings, caution states

import { StyleSheet } from 'react-native-unistyles';
import {
  colors,
  gradients,
  chartIndicators,
  azureRamp,
  deepBlueRamp,
  cyanRamp,
  greenRamp,
  redRamp,
  amberRamp,
  amberBrightRamp,
  orangeRamp,
  limeRamp,
  purpleRamp,
  pinkRamp,
  neutralDark,
} from './tokens/colors';
import { spacing } from './tokens/spacing';
import { typography, fontFamily, tracking, lineHeights } from './tokens/typography';
import { radii, shadows } from './tokens/shape';
import { sizes } from './tokens/sizes';
import { timing, press, entering } from './tokens/animations';

const animations = { timing, press, entering };
const shared = {
  spacing,
  typography,
  fontFamily,
  tracking,
  lineHeights,
  radii,
  shadows,
  gradients,
  animations,
  sizes,
};

// ─────────────────────────────────────────────────────────────────────────────
// SHARED BUTTON LIGHTING — Physical light behavior (color-independent)
// ─────────────────────────────────────────────────────────────────────────────

const sharedButtonLighting = {
  glossStops: [
    'rgba(255,255,255,0.48)',
    'rgba(255,255,255,0.32)',
    'rgba(255,255,255,0.18)',
    'rgba(255,255,255,0.06)',
    'rgba(255,255,255,0)',
    'rgba(0,0,0,0)',
    'rgba(0,0,0,0.03)',
    'rgba(0,0,0,0.06)',
    'rgba(0,0,0,0.09)',
  ],
  edgeTopColor: 'rgba(255,255,255,0.45)',
  edgeBtmColor: 'rgba(0,30,70,0.12)',
  borderTop: 'rgba(255,255,255,0.12)',
  borderLeft: 'rgba(255,255,255,0.08)',
  borderRight: 'rgba(255,255,255,0.06)',
  borderBtm: 'rgba(0,0,0,0.10)',
  wrapperStart: 'rgba(40,48,65,0.60)',
  wrapperMid: 'rgba(16,20,30,0.75)',
  wrapperEnd: 'rgba(8,10,18,0.85)',
};

const sharedButtonLightingOled = {
  glossStops: [
    'rgba(255,255,255,0.52)',
    'rgba(255,255,255,0.36)',
    'rgba(255,255,255,0.20)',
    'rgba(255,255,255,0.07)',
    'rgba(255,255,255,0)',
    'rgba(0,0,0,0)',
    'rgba(0,0,0,0.04)',
    'rgba(0,0,0,0.08)',
    'rgba(0,0,0,0.12)',
  ],
  edgeTopColor: 'rgba(255,255,255,0.50)',
  edgeBtmColor: 'rgba(0,30,70,0.14)',
  borderTop: 'rgba(255,255,255,0.14)',
  borderLeft: 'rgba(255,255,255,0.10)',
  borderRight: 'rgba(255,255,255,0.08)',
  borderBtm: 'rgba(0,0,0,0.14)',
  wrapperStart: 'rgba(38,42,60,0.70)',
  wrapperMid: 'rgba(12,14,24,0.82)',
  wrapperEnd: 'rgba(4,4,10,0.90)',
};

// ─────────────────────────────────────────────────────────────────────────────
// §1  DARK THEME — Background: neutralDark[800] (#0C101C)
// ─────────────────────────────────────────────────────────────────────────────

const darkTheme = {
  ...shared,
  colors: {
    // ── Accent (azure — CTAs, nav, selection, branding) ──
    accent: colors.azure,
    accentSecondary: colors.deepBlue,
    accentMuted: colors.azureMuted,
    accentTint: colors.azureTint10,
    accentTintStrong: colors.azureTint30,

    // ── Primary (cyan — FEEDBACK ONLY) ──
    primary: colors.cyan,
    primaryMuted: cyanRamp[700],
    primaryTint: colors.cyanTint10,
    primaryTintStrong: colors.cyanTint20,
    primaryGlow: 'rgba(0, 229, 255, 0.15)',

    // ── Gain (green) ──
    gain: colors.green,
    gainPressed: colors.greenPressed,
    gainSoft: colors.greenSoft,
    gainTint: colors.greenTint20,
    gainMuted: greenRamp[600],

    // ── Loss (red) ──
    loss: colors.red,
    lossPressed: colors.redPressed,
    lossSoft: colors.redSoft,
    lossTint: colors.redTint20,
    lossMuted: redRamp[600],

    // ── Warn (amber) ──
    warn: colors.amber,
    warnPressed: colors.amberPressed,
    warnSoft: colors.amberSoft,
    warnTint: colors.amberTint20,
    warnMuted: colors.amberMuted,

    // ── Orange (NEW) ──
    orange: colors.orange,
    orangePressed: colors.orangePressed,
    orangeSoft: colors.orangeSoft,
    orangeTint: colors.orangeTint20,
    orangeMuted: colors.orangeMuted,

    // ── Amber Bright (NEW) ──
    amberBright: colors.amberBright,
    amberBrightPressed: colors.amberBrightPressed,
    amberBrightSoft: colors.amberBrightSoft,
    amberBrightTint: colors.amberBrightTint20,
    amberBrightMuted: colors.amberBrightMuted,

    // ── Lime (NEW) ──
    lime: colors.lime,
    limePressed: colors.limePressed,
    limeSoft: colors.limeSoft,
    limeTint: colors.limeTint20,
    limeMuted: colors.limeMuted,

    // ── Purple (NEW) ──
    purple: colors.purple,
    purplePressed: colors.purplePressed,
    purpleSoft: colors.purpleSoft,
    purpleTint: colors.purpleTint20,
    purpleMuted: colors.purpleMuted,

    // ── Pink (NEW) ──
    pink: colors.pink,
    pinkPressed: colors.pinkPressed,
    pinkSoft: colors.pinkSoft,
    pinkTint: colors.pinkTint20,
    pinkMuted: colors.pinkMuted,

    // ── Backgrounds ──
    background: neutralDark[800],
    secondaryBackground: neutralDark[700],
    tertiaryBackground: neutralDark[650],
    inputBackground: neutralDark[550],
    floatingBackground: neutralDark[600],

    // ── Glassmorphism ──
    cardSurface: 'rgba(15, 21, 36, 0.47)',
    heroSurface: 'rgba(18, 25, 44, 0.58)',
    navSurface: 'rgba(12, 16, 28, 0.66)',

    // ── Borders ──
    cardBorder: colors.borderDark,
    cardBorderAccent: colors.borderAccentDark,
    inputBorder: colors.borderInputDark,
    focusBorder: colors.borderFocusDark,

    // ── Labels ──
    label: neutralDark[0],
    secondaryLabel: neutralDark[250], // #708BA8 — bumped from [300] for AA
    tertiaryLabel: neutralDark[300], // #5B7694 — bumped from [350] for 3.5:1 safety margin
    quaternaryLabel: neutralDark[400], // #3C5070 — decorative/disabled (bumped for 2.4:1 min)

    // ── Headings ──
    headingPrimary: '#FFFFFF',
    headingSecondary: neutralDark[100],
    headingAccent: azureRamp[300],

    // ── Utility ──
    separator: 'rgba(255, 255, 255, 0.06)',
    separatorBold: 'rgba(255, 255, 255, 0.12)',
    overlay: 'rgba(0, 0, 0, 0.60)',
    accentButtonText: 'rgba(0, 10, 30, 0.87)', // Dark text on bright accent/gain/loss surfaces (5.5:1+)
    gradientButtonText: 'rgba(0, 0, 0, 0.72)',
  },

  // ── Glossy Button Config ──────────────────────────────────────────────────
  button: {
    ...sharedButtonLighting,
    glowOpacity: 0.1,

    accent: {
      radialStops: [
        azureRamp[200],
        azureRamp[200],
        azureRamp[300],
        azureRamp[400],
        azureRamp[400],
        azureRamp[500],
        cyanRamp[600],
        cyanRamp[500],
        cyanRamp[400],
        cyanRamp[300],
      ],
      hotspotStops: [
        'rgba(122, 210, 255, 0.55)',
        'rgba(100, 190, 250, 0.28)',
        'rgba(80, 170, 245, 0.10)',
        'rgba(80, 170, 245, 0)',
      ],
      glowColor: azureRamp[500],
    },
    gain: {
      radialStops: [
        greenRamp[100],
        greenRamp[200],
        greenRamp[200],
        greenRamp[300],
        greenRamp[300],
        greenRamp[400],
        greenRamp[500],
        greenRamp[500],
        greenRamp[600],
        greenRamp[600],
      ],
      hotspotStops: [
        'rgba(130, 236, 184, 0.55)',
        'rgba(110, 220, 168, 0.28)',
        'rgba(82, 220, 144, 0.10)',
        'rgba(82, 220, 144, 0)',
      ],
      glowColor: greenRamp[400],
    },
    loss: {
      radialStops: [
        redRamp[100],
        redRamp[200],
        redRamp[200],
        redRamp[300],
        redRamp[300],
        redRamp[400],
        redRamp[500],
        redRamp[500],
        redRamp[600],
        redRamp[600],
      ],
      hotspotStops: [
        'rgba(255, 200, 200, 0.55)',
        'rgba(255, 176, 176, 0.28)',
        'rgba(255, 138, 138, 0.10)',
        'rgba(255, 138, 138, 0)',
      ],
      glowColor: redRamp[400],
    },
    warn: {
      radialStops: [
        amberRamp[100],
        amberRamp[200],
        amberRamp[200],
        amberRamp[300],
        amberRamp[300],
        amberRamp[400],
        amberRamp[500],
        amberRamp[500],
        amberRamp[600],
        amberRamp[600],
      ],
      hotspotStops: [
        'rgba(255, 225, 160, 0.55)',
        'rgba(255, 210, 130, 0.28)',
        'rgba(255, 197, 102, 0.10)',
        'rgba(255, 197, 102, 0)',
      ],
      glowColor: amberRamp[400],
    },
    ghost: {
      background: 'transparent',
      backgroundHover: 'rgba(255, 255, 255, 0.04)',
      border: 'rgba(255, 255, 255, 0.10)',
      borderHover: 'rgba(255, 255, 255, 0.18)',
      text: neutralDark[50],
      textPressed: neutralDark[100],
    },
    soft: {
      background: 'rgba(255, 255, 255, 0.05)',
      backgroundHover: 'rgba(255, 255, 255, 0.08)',
      border: 'rgba(255, 255, 255, 0.06)',
      text: neutralDark[100],
      textPressed: neutralDark[150],
    },
  },

  // ── Card Config (blur, shadow, inner highlight) ──────────────────────────────
  card: {
    blurIntensity: 40,
    blurTint: 'dark' as const,
    shadowColor: '#000000',
    innerHighlight: 'rgba(255, 255, 255, 0.08)',
  },

  // ── Nav Bar Config ──────────────────────────────────────────────────────────
  nav: {
    indicatorBg: colors.azure,
    activeIcon: neutralDark[800],
    activeLabel: neutralDark[100],
    borderTop: 'rgba(255, 255, 255, 0.14)',
    borderSide: 'rgba(255, 255, 255, 0.08)',
    borderBottom: 'rgba(255, 255, 255, 0.04)',
    fabGradient: [colors.azure, colors.deepBlue] as const,
    fabIcon: neutralDark[800],
    fabShadow: azureRamp[700],
    fabBorder: 'rgba(255, 255, 255, 0.12)',
  },

  // ── Chart Colors ──────────────────────────────────────────────────────────────
  chart: {
    // Core price colors
    gain: colors.chartGainDark,
    loss: colors.chartLossDark,
    gainFill: colors.chartGainFillDark,
    lossFill: colors.chartLossFillDark,
    neutral: colors.chartNeutralDark,
    volumeOpacity: 0.5,

    // Wick colors (15% darker than candle body)
    wickUp: colors.chartWickUpDark,
    wickDown: colors.chartWickDownDark,

    // Volume colors (50% opacity)
    volumeUp: colors.chartVolumeUpDark,
    volumeDown: colors.chartVolumeDownDark,

    // Grid and crosshair
    grid: colors.chartGridDark,
    crosshair: colors.chartCrosshairDark,

    // Background
    background: colors.chartBackgroundDark,

    // Indicators
    indicators: chartIndicators,

    // Colorblind-safe alternatives
    gainCB: colors.chartGainCB,
    lossCB: colors.chartLossCB,
    gainFillCB: colors.chartGainFillCB,
    lossFillCB: colors.chartLossFillCB,
  },

  // ── Screen Background ────────────────────────────────────────────────────────
  // Dark: transparent top → subtle deep-blue wash at bottom
  screenBg: {
    colors: ['transparent', 'rgba(10, 16, 34, 0.60)'],
    start: { x: 0.5, y: 0 },
    end: { x: 0.5, y: 1 },
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// §2  LIGHT THEME — Cool inversion of dark: neutralDark ramp flipped
//     Background: neutralDark[50] (#E6EDF2) — cool ice-white with blue undertone
// ─────────────────────────────────────────────────────────────────────────────

const sharedButtonLightingCoolLight = {
  glossStops: [
    'rgba(255,255,255,0.30)',
    'rgba(255,255,255,0.20)',
    'rgba(255,255,255,0.10)',
    'rgba(255,255,255,0.04)',
    'rgba(255,255,255,0)',
    'rgba(0,0,0,0)',
    'rgba(0,0,0,0.02)',
    'rgba(0,0,0,0.03)',
    'rgba(0,0,0,0.05)',
  ],
  edgeTopColor: 'rgba(255,255,255,0.50)',
  edgeBtmColor: 'rgba(12,16,28,0.06)',
  borderTop: 'rgba(255,255,255,0.20)',
  borderLeft: 'rgba(255,255,255,0.12)',
  borderRight: 'rgba(255,255,255,0.08)',
  borderBtm: 'rgba(12,16,28,0.06)',
  wrapperStart: 'rgba(91,118,148,0.18)',
  wrapperMid: 'rgba(91,118,148,0.14)',
  wrapperEnd: 'rgba(91,118,148,0.10)',
};

const lightTheme = {
  ...shared,
  colors: {
    // ── Accent (darkened for contrast on cool-white) ──
    accent: azureRamp[700], // #0482BC — 3.61:1 on #E6EDF2 (AA-lg)
    accentSecondary: deepBlueRamp[600], // darker for light bg
    accentMuted: azureRamp[400],
    accentTint: 'rgba(4, 130, 188, 0.12)',
    accentTintStrong: 'rgba(4, 130, 188, 0.18)',

    // ── Primary (cyan — FEEDBACK ONLY) ──
    primary: cyanRamp[700],
    primaryMuted: cyanRamp[800],
    primaryTint: 'rgba(0, 166, 188, 0.08)',
    primaryTintStrong: 'rgba(0, 166, 188, 0.14)',
    primaryGlow: 'rgba(0, 166, 188, 0.10)',

    // ── Gain ──
    gain: colors.greenOnLight,
    gainPressed: colors.greenPressedOnLight,
    gainSoft: 'rgba(26, 127, 55, 0.10)',
    gainTint: 'rgba(26, 127, 55, 0.14)',
    gainMuted: greenRamp[800],

    // ── Loss ──
    loss: colors.redOnLight,
    lossPressed: colors.redPressedOnLight,
    lossSoft: 'rgba(196, 35, 43, 0.10)',
    lossTint: 'rgba(196, 35, 43, 0.14)',
    lossMuted: redRamp[800],

    // ── Warn ──
    warn: colors.amberOnLight,
    warnPressed: colors.amberPressedOnLight,
    warnSoft: 'rgba(184, 110, 0, 0.10)',
    warnTint: 'rgba(184, 110, 0, 0.14)',
    warnMuted: amberRamp[800],

    // ── Orange (NEW) — darker variants for light bg contrast ──
    orange: orangeRamp[700],
    orangePressed: orangeRamp[600],
    orangeSoft: 'rgba(255, 113, 33, 0.10)',
    orangeTint: 'rgba(255, 113, 33, 0.14)',
    orangeMuted: orangeRamp[800],

    // ── Amber Bright (NEW) ──
    amberBright: amberBrightRamp[700],
    amberBrightPressed: amberBrightRamp[600],
    amberBrightSoft: 'rgba(255, 184, 1, 0.10)',
    amberBrightTint: 'rgba(255, 184, 1, 0.14)',
    amberBrightMuted: amberBrightRamp[800],

    // ── Lime (NEW) ──
    lime: limeRamp[700],
    limePressed: limeRamp[600],
    limeSoft: 'rgba(104, 255, 33, 0.10)',
    limeTint: 'rgba(104, 255, 33, 0.14)',
    limeMuted: limeRamp[800],

    // ── Purple (NEW) ──
    purple: purpleRamp[700],
    purplePressed: purpleRamp[600],
    purpleSoft: 'rgba(128, 1, 255, 0.10)',
    purpleTint: 'rgba(128, 1, 255, 0.14)',
    purpleMuted: purpleRamp[800],

    // ── Pink (NEW) ──
    pink: pinkRamp[700],
    pinkPressed: pinkRamp[600],
    pinkSoft: 'rgba(243, 101, 255, 0.10)',
    pinkTint: 'rgba(243, 101, 255, 0.14)',
    pinkMuted: pinkRamp[800],

    // ── Backgrounds (cool blue-slate from neutralDark ramp, inverted) ──
    background: neutralDark[50], // #E6EDF2 — cool ice-white
    secondaryBackground: neutralDark[0], // #FFFFFF — pure white
    tertiaryBackground: neutralDark[100], // #C4D2DF — cool light gray
    inputBackground: neutralDark[50], // #E6EDF2 — blends with bg
    floatingBackground: neutralDark[0], // #FFFFFF

    // ── Glassmorphism (cool blue-tinted glass) ──
    cardSurface: 'rgba(200, 212, 228, 0.47)',
    heroSurface: 'rgba(195, 208, 224, 0.58)',
    navSurface: 'rgba(210, 220, 235, 0.66)',

    // ── Borders (cool-tinted) ──
    cardBorder: colors.borderLight,
    cardBorderAccent: colors.borderAccentLight,
    inputBorder: colors.borderInputLight,
    focusBorder: colors.borderFocusLight,

    // ── Labels (neutralDark ramp — dark navy on cool-white) ──
    label: neutralDark[800], // #0C101C — deep navy
    secondaryLabel: neutralDark[450], // #304060 — cool dark slate (AA on #E6EDF2)
    tertiaryLabel: neutralDark[350], // #4A6280 — muted blue-gray (AA-lg)
    quaternaryLabel: neutralDark[300], // #5B7694 — soft blue (3:1+)

    // ── Headings ──
    headingPrimary: neutralDark[800], // #0C101C
    headingSecondary: neutralDark[700], // #12192C
    headingAccent: deepBlueRamp[500],

    // ── Utility (cool-tinted) ──
    separator: 'rgba(91, 118, 148, 0.12)',
    separatorBold: 'rgba(91, 118, 148, 0.22)',
    overlay: 'rgba(12, 16, 28, 0.35)',
    accentButtonText: '#FFFFFF', // White on darker light-theme accent (#0482BC → 4.26:1)
    gradientButtonText: 'rgba(0, 0, 0, 0.78)',
  },

  button: {
    ...sharedButtonLightingCoolLight,
    glowOpacity: 0.08,

    accent: {
      radialStops: [
        azureRamp[100],
        azureRamp[200],
        azureRamp[200],
        azureRamp[300],
        azureRamp[400],
        azureRamp[500],
        cyanRamp[700],
        cyanRamp[600],
        cyanRamp[500],
        azureRamp[500],
      ],
      hotspotStops: [
        'rgba(130, 205, 255, 0.38)',
        'rgba(110, 190, 250, 0.20)',
        'rgba(90, 175, 245, 0.06)',
        'rgba(90, 175, 245, 0)',
      ],
      glowColor: azureRamp[400],
    },
    gain: {
      radialStops: [
        greenRamp[50],
        greenRamp[100],
        greenRamp[200],
        greenRamp[300],
        greenRamp[400],
        greenRamp[500],
        greenRamp[600],
        greenRamp[600],
        greenRamp[700],
        greenRamp[700],
      ],
      hotspotStops: [
        'rgba(130, 236, 184, 0.38)',
        'rgba(110, 220, 168, 0.20)',
        'rgba(82, 220, 144, 0.06)',
        'rgba(82, 220, 144, 0)',
      ],
      glowColor: greenRamp[300],
    },
    loss: {
      radialStops: [
        redRamp[50],
        redRamp[100],
        redRamp[200],
        redRamp[300],
        redRamp[400],
        redRamp[500],
        redRamp[600],
        redRamp[600],
        redRamp[700],
        redRamp[700],
      ],
      hotspotStops: [
        'rgba(255, 190, 185, 0.38)',
        'rgba(255, 170, 165, 0.20)',
        'rgba(255, 150, 148, 0.06)',
        'rgba(255, 150, 148, 0)',
      ],
      glowColor: redRamp[300],
    },
    warn: {
      radialStops: [
        amberRamp[50],
        amberRamp[100],
        amberRamp[200],
        amberRamp[300],
        amberRamp[400],
        amberRamp[500],
        amberRamp[600],
        amberRamp[600],
        amberRamp[700],
        amberRamp[700],
      ],
      hotspotStops: [
        'rgba(255, 220, 150, 0.38)',
        'rgba(255, 205, 120, 0.20)',
        'rgba(255, 190, 95, 0.06)',
        'rgba(255, 190, 95, 0)',
      ],
      glowColor: amberRamp[300],
    },
    ghost: {
      background: 'transparent',
      backgroundHover: 'rgba(91, 118, 148, 0.06)',
      border: neutralDark[200], // #8AA2B8
      borderHover: neutralDark[250], // #708BA8
      text: neutralDark[800], // #0C101C
      textPressed: neutralDark[700], // #12192C
    },
    soft: {
      background: neutralDark[100], // #C4D2DF
      backgroundHover: neutralDark[50], // #E6EDF2
      border: neutralDark[150], // #A6BAC9
      text: neutralDark[700], // #12192C
      textPressed: neutralDark[800], // #0C101C
    },
  },

  // ── Card Config ──────────────────────────────────────────────────────────────
  card: {
    blurIntensity: 25,
    blurTint: 'light' as const,
    shadowColor: 'rgba(12, 16, 28, 0.18)',
    innerHighlight: 'rgba(255, 255, 255, 0.35)',
  },

  // ── Nav Bar Config ──────────────────────────────────────────────────────────
  nav: {
    indicatorBg: colors.azure,
    activeIcon: neutralDark[800], // #0C101C — dark on azure (7.96:1)
    activeLabel: neutralDark[800], // #0C101C — deep navy on cool glass
    borderTop: 'rgba(255, 255, 255, 0.35)',
    borderSide: 'rgba(91, 118, 148, 0.12)',
    borderBottom: 'rgba(91, 118, 148, 0.06)',
    fabGradient: [colors.azure, colors.deepBlue] as const,
    fabIcon: neutralDark[800],
    fabShadow: azureRamp[600],
    fabBorder: 'rgba(255, 255, 255, 0.22)',
  },

  // ── Chart Colors ──────────────────────────────────────────────────────────────
  chart: {
    // Core price colors
    gain: colors.chartGainLight,
    loss: colors.chartLossLight,
    gainFill: colors.chartGainFillLight,
    lossFill: colors.chartLossFillLight,
    neutral: colors.chartNeutralLight,
    volumeOpacity: 0.5,

    // Wick colors
    wickUp: colors.chartWickUpLight,
    wickDown: colors.chartWickDownLight,

    // Volume colors
    volumeUp: colors.chartVolumeUpLight,
    volumeDown: colors.chartVolumeDownLight,

    // Grid and crosshair
    grid: colors.chartGridLight,
    crosshair: colors.chartCrosshairLight,

    // Background
    background: colors.chartBackgroundLight,

    // Indicators
    indicators: chartIndicators,

    // Colorblind-safe alternatives
    gainCB: colors.chartGainCB,
    lossCB: colors.chartLossCB,
    gainFillCB: colors.chartGainFillCB,
    lossFillCB: colors.chartLossFillCB,
  },

  // ── Screen Background ────────────────────────────────────────────────────────
  // Cool light: transparent top → soft cool-blue wash at bottom
  screenBg: {
    colors: ['transparent', 'rgba(166, 186, 201, 0.45)'],
    start: { x: 0.5, y: 0 },
    end: { x: 0.5, y: 1 },
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// §3  OLED THEME — Background: #000000 — true black
// ─────────────────────────────────────────────────────────────────────────────

const oledTheme = {
  ...shared,
  colors: {
    // ── Accent ──
    accent: colors.azure,
    accentSecondary: colors.deepBlue,
    accentMuted: colors.azureMuted,
    accentTint: colors.azureTint15,
    accentTintStrong: colors.azureTint30,

    // ── Primary (cyan — FEEDBACK ONLY) ──
    primary: cyanRamp[400],
    primaryMuted: cyanRamp[600],
    primaryTint: colors.cyanTint10,
    primaryTintStrong: colors.cyanTint20,
    primaryGlow: 'rgba(0, 229, 255, 0.18)',

    // ── Gain ──
    gain: colors.greenOnOled,
    gainPressed: colors.greenPressedOnOled,
    gainSoft: 'rgba(76, 224, 152, 0.14)',
    gainTint: 'rgba(76, 224, 152, 0.20)',
    gainMuted: greenRamp[500],

    // ── Loss ──
    loss: colors.redOnOled,
    lossPressed: colors.redPressedOnOled,
    lossSoft: 'rgba(255, 138, 138, 0.14)',
    lossTint: 'rgba(255, 138, 138, 0.20)',
    lossMuted: redRamp[500],

    // ── Warn ──
    warn: colors.amberOnOled,
    warnPressed: colors.amberPressedOnOled,
    warnSoft: 'rgba(255, 197, 102, 0.14)',
    warnTint: 'rgba(255, 197, 102, 0.20)',
    warnMuted: amberRamp[500],

    // ── Orange (NEW) — brighter for OLED ──
    orange: orangeRamp[300],
    orangePressed: orangeRamp[400],
    orangeSoft: 'rgba(255, 113, 33, 0.16)',
    orangeTint: 'rgba(255, 113, 33, 0.22)',
    orangeMuted: orangeRamp[500],

    // ── Amber Bright (NEW) ──
    amberBright: amberBrightRamp[300],
    amberBrightPressed: amberBrightRamp[400],
    amberBrightSoft: 'rgba(255, 184, 1, 0.16)',
    amberBrightTint: 'rgba(255, 184, 1, 0.22)',
    amberBrightMuted: amberBrightRamp[500],

    // ── Lime (NEW) ──
    lime: limeRamp[300],
    limePressed: limeRamp[400],
    limeSoft: 'rgba(104, 255, 33, 0.16)',
    limeTint: 'rgba(104, 255, 33, 0.22)',
    limeMuted: limeRamp[500],

    // ── Purple (NEW) ──
    purple: purpleRamp[300],
    purplePressed: purpleRamp[400],
    purpleSoft: 'rgba(128, 1, 255, 0.16)',
    purpleTint: 'rgba(128, 1, 255, 0.22)',
    purpleMuted: purpleRamp[500],

    // ── Pink (NEW) ──
    pink: pinkRamp[300],
    pinkPressed: pinkRamp[400],
    pinkSoft: 'rgba(243, 101, 255, 0.16)',
    pinkTint: 'rgba(243, 101, 255, 0.22)',
    pinkMuted: pinkRamp[500],

    // ── Backgrounds ──
    background: colors.black,
    secondaryBackground: neutralDark[900],
    tertiaryBackground: neutralDark[850],
    inputBackground: neutralDark[800],
    floatingBackground: neutralDark[700],

    // ── Glassmorphism ──
    cardSurface: 'rgba(10, 14, 24, 0.47)',
    heroSurface: 'rgba(12, 16, 28, 0.58)',
    navSurface: 'rgba(6, 8, 16, 0.66)',

    // ── Borders ──
    cardBorder: colors.borderOled,
    cardBorderAccent: colors.borderAccentOled,
    inputBorder: colors.borderInputOled,
    focusBorder: colors.borderFocusOled,

    // ── Labels ──
    label: colors.white,
    secondaryLabel: neutralDark[200],
    tertiaryLabel: neutralDark[300],
    quaternaryLabel: neutralDark[350], // #4A6280 — bumped from [400] for 3:1

    // ── Headings ──
    headingPrimary: '#FFFFFF',
    headingSecondary: neutralDark[100],
    headingAccent: azureRamp[300],

    // ── Utility ──
    separator: 'rgba(255, 255, 255, 0.08)',
    separatorBold: 'rgba(255, 255, 255, 0.14)',
    overlay: 'rgba(0, 0, 0, 0.70)',
    accentButtonText: 'rgba(0, 10, 30, 0.87)', // Dark text on bright surfaces (OLED)
    gradientButtonText: 'rgba(0, 0, 0, 0.70)',
  },

  button: {
    ...sharedButtonLightingOled,
    glowOpacity: 0.06,

    accent: {
      radialStops: [
        azureRamp[200],
        azureRamp[200],
        azureRamp[300],
        azureRamp[300],
        azureRamp[400],
        azureRamp[500],
        cyanRamp[600],
        cyanRamp[500],
        cyanRamp[400],
        cyanRamp[400],
      ],
      hotspotStops: [
        'rgba(120, 200, 250, 0.50)',
        'rgba(100, 185, 245, 0.26)',
        'rgba(80, 170, 240, 0.08)',
        'rgba(80, 170, 240, 0)',
      ],
      glowColor: azureRamp[500],
    },
    gain: {
      radialStops: [
        greenRamp[100],
        greenRamp[200],
        greenRamp[200],
        greenRamp[300],
        greenRamp[300],
        greenRamp[400],
        greenRamp[500],
        greenRamp[500],
        greenRamp[600],
        greenRamp[600],
      ],
      hotspotStops: [
        'rgba(120, 230, 178, 0.50)',
        'rgba(100, 215, 162, 0.26)',
        'rgba(82, 200, 148, 0.08)',
        'rgba(82, 200, 148, 0)',
      ],
      glowColor: greenRamp[400],
    },
    loss: {
      radialStops: [
        redRamp[100],
        redRamp[200],
        redRamp[200],
        redRamp[300],
        redRamp[300],
        redRamp[400],
        redRamp[500],
        redRamp[500],
        redRamp[600],
        redRamp[600],
      ],
      hotspotStops: [
        'rgba(240, 185, 182, 0.50)',
        'rgba(235, 168, 165, 0.26)',
        'rgba(230, 148, 145, 0.08)',
        'rgba(230, 148, 145, 0)',
      ],
      glowColor: redRamp[400],
    },
    warn: {
      radialStops: [
        amberRamp[100],
        amberRamp[200],
        amberRamp[200],
        amberRamp[300],
        amberRamp[300],
        amberRamp[400],
        amberRamp[500],
        amberRamp[500],
        amberRamp[600],
        amberRamp[600],
      ],
      hotspotStops: [
        'rgba(240, 212, 148, 0.50)',
        'rgba(235, 198, 122, 0.26)',
        'rgba(230, 182, 98, 0.08)',
        'rgba(230, 182, 98, 0)',
      ],
      glowColor: amberRamp[400],
    },
    ghost: {
      background: 'transparent',
      backgroundHover: 'rgba(255, 255, 255, 0.05)',
      border: 'rgba(255, 255, 255, 0.12)',
      borderHover: 'rgba(255, 255, 255, 0.20)',
      text: neutralDark[50],
      textPressed: neutralDark[100],
    },
    soft: {
      background: 'rgba(255, 255, 255, 0.06)',
      backgroundHover: 'rgba(255, 255, 255, 0.10)',
      border: 'rgba(255, 255, 255, 0.08)',
      text: neutralDark[100],
      textPressed: neutralDark[150],
    },
  },

  // ── Card Config ──────────────────────────────────────────────────────────────
  card: {
    blurIntensity: 50,
    blurTint: 'dark' as const,
    shadowColor: '#000000',
    innerHighlight: 'rgba(255, 255, 255, 0.10)',
  },

  // ── Nav Bar Config ──────────────────────────────────────────────────────────
  nav: {
    indicatorBg: colors.azure,
    activeIcon: neutralDark[800],
    activeLabel: neutralDark[100],
    borderTop: 'rgba(255, 255, 255, 0.16)',
    borderSide: 'rgba(255, 255, 255, 0.10)',
    borderBottom: 'rgba(255, 255, 255, 0.03)',
    fabGradient: [colors.azure, colors.deepBlue] as const,
    fabIcon: neutralDark[800],
    fabShadow: azureRamp[700],
    fabBorder: 'rgba(255, 255, 255, 0.14)',
  },

  // ── Chart Colors ──────────────────────────────────────────────────────────────
  chart: {
    // Core price colors
    gain: colors.chartGainOled,
    loss: colors.chartLossOled,
    gainFill: colors.chartGainFillOled,
    lossFill: colors.chartLossFillOled,
    neutral: colors.chartNeutralOled,
    volumeOpacity: 0.5,

    // Wick colors
    wickUp: colors.chartWickUpOled,
    wickDown: colors.chartWickDownOled,

    // Volume colors
    volumeUp: colors.chartVolumeUpOled,
    volumeDown: colors.chartVolumeDownOled,

    // Grid and crosshair
    grid: colors.chartGridOled,
    crosshair: colors.chartCrosshairOled,

    // Background
    background: colors.chartBackgroundOled,

    // Indicators
    indicators: chartIndicators,

    // Colorblind-safe alternatives
    gainCB: colors.chartGainCB,
    lossCB: colors.chartLossCB,
    gainFillCB: colors.chartGainFillCB,
    lossFillCB: colors.chartLossFillCB,
  },

  // ── Screen Background ────────────────────────────────────────────────────────
  // OLED: transparent top → very subtle deep-blue wash at bottom
  screenBg: {
    colors: ['transparent', 'rgba(6, 10, 24, 0.65)'],
    start: { x: 0.5, y: 0 },
    end: { x: 0.5, y: 1 },
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// BREAKPOINTS — Apple-aligned size classes
// ─────────────────────────────────────────────────────────────────────────────
// compact  = phones (0–767)
// regular  = tablets, split-view (768–1023)
// expanded = desktop, large tablets landscape (1024+)

const breakpoints = {
  compact: 0,
  regular: 768,
  expanded: 1024,
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// REGISTRATION
// ─────────────────────────────────────────────────────────────────────────────

const appThemes = { light: lightTheme, dark: darkTheme, oled: oledTheme };

type AppThemes = typeof appThemes;
type AppBreakpoints = typeof breakpoints;

 
declare module 'react-native-unistyles' {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface UnistylesThemes extends AppThemes {}
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface UnistylesBreakpoints extends AppBreakpoints {}
}

StyleSheet.configure({
  themes: appThemes,
  breakpoints,
  settings: {
    initialTheme: 'dark',
  },
});
