// __mocks__/react-native-unistyles.ts
// Minimal mock so tests never touch native unistyles bindings

import { StyleSheet as RNStyleSheet } from 'react-native';

const FONT = 'System';

// Shared gradient button lighting constants (same values as dark theme)
const SHARED_LIGHTING = {
  glossStops: [
    'rgba(255,255,255,0.28)',
    'rgba(255,255,255,0.18)',
    'rgba(255,255,255,0.08)',
    'rgba(255,255,255,0.02)',
    'rgba(255,255,255,0)',
    'rgba(0,0,0,0)',
    'rgba(0,0,0,0.02)',
    'rgba(0,0,0,0.06)',
    'rgba(0,0,0,0.10)',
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

const RADIAL_STOPS_PLACEHOLDER = [
  '#fff', '#eee', '#ddd', '#ccc', '#bbb',
  '#aaa', '#999', '#888', '#777', '#666',
] as const;

const HOTSPOT_STOPS_PLACEHOLDER = [
  'rgba(255,255,255,0.5)',
  'rgba(255,255,255,0.25)',
  'rgba(255,255,255,0.1)',
  'rgba(255,255,255,0)',
] as const;

const theme = {
  colors: {
    background: '#000000',
    secondaryBackground: '#1C1C1E',
    tertiaryBackground: '#2C2C2E',
    label: '#FFFFFF',
    secondaryLabel: '#EBEBF5',
    tertiaryLabel: '#5B7694',
    separator: '#38383A',
    separatorBold: 'rgba(255,255,255,0.12)',
    accent: '#0A84FF',
    accentSecondary: '#0071EB',
    accentButtonText: '#FFFFFF',
    accentMuted: '#1A3A5C',
    accentTint: 'rgba(10,132,255,0.12)',
    accentTintStrong: 'rgba(10,132,255,0.20)',
    gain: '#30D158',
    gainPressed: '#28B34A',
    loss: '#FF453A',
    lossPressed: '#E03530',
    warn: '#FFD60A',
    warnPressed: '#E6C109',
    warnSoft: 'rgba(255,214,10,0.12)',
    inputBorder: '#48484A',
    overlay: 'rgba(0,0,0,0.5)',
    headingPrimary: '#FFFFFF',
    headingAccent: '#4A90D9',
    cardBorder: '#38383A',
    cardBorderAccent: '#1A4A80',
    chartGrid: '#2C2C2E',
    gradientButtonText: 'rgba(0,0,0,0.72)',
  },
  spacing: {
    p1: 4, p2: 8, p3: 12, p4: 16, p5: 20, p6: 24,
    p8: 32, p10: 40, p12: 48,
    buttonPx: 20, buttonPy: 12,
    screenPx: 20,
  },
  radii: { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, full: 9999 },
  sizes: {
    avatarXs: 24, avatarSm: 32, avatarMd: 40, avatarLg: 56, avatarXl: 80,
    iconXs: 12, iconSm: 16, iconMd: 20, iconLg: 24, iconXl: 32,
    touchTarget: 44, touchTargetSm: 36, touchTargetLg: 52,
    statusDot: 6,
    sparklineHeight: 32, sparklineWidth: 56,
    keypadButtonHeight: 60,
  },
  typography: {
    body: { fontSize: 17, lineHeight: 22, fontFamily: FONT },
    headline: { fontSize: 17, fontWeight: '600' as const, lineHeight: 22, fontFamily: FONT },
    display: { fontSize: 40, lineHeight: 48, fontFamily: FONT },
    hero: { fontSize: 32, lineHeight: 40, fontFamily: FONT },
    largeTitle: { fontSize: 34, lineHeight: 41, fontFamily: FONT },
    title1: { fontSize: 28, lineHeight: 34, fontFamily: FONT },
    title2: { fontSize: 22, lineHeight: 28, fontFamily: FONT },
    title3: { fontSize: 20, lineHeight: 25, fontFamily: FONT },
    callout: { fontSize: 16, lineHeight: 21, fontFamily: FONT },
    subhead: { fontSize: 15, lineHeight: 20, fontFamily: FONT },
    footnote: { fontSize: 13, lineHeight: 18, fontFamily: FONT },
    caption1: { fontSize: 12, lineHeight: 16, fontFamily: FONT },
    caption2: { fontSize: 11, lineHeight: 13, fontFamily: FONT },
    bodyMedium: { fontSize: 17, fontWeight: '500' as const, fontFamily: FONT },
    calloutMedium: { fontSize: 16, fontWeight: '500' as const, fontFamily: FONT },
    footnoteMedium: { fontSize: 13, fontWeight: '500' as const, fontFamily: FONT },
    caption1Medium: { fontSize: 12, fontWeight: '500' as const, fontFamily: FONT },
    title3SemiBold: { fontSize: 20, fontWeight: '600' as const, fontFamily: FONT },
    headlineSemiBold: { fontSize: 17, fontWeight: '600' as const, fontFamily: FONT },
    bodySemiBold: { fontSize: 17, fontWeight: '600' as const, fontFamily: FONT },
    calloutSemiBold: { fontSize: 16, fontWeight: '600' as const, fontFamily: FONT },
    subheadSemiBold: { fontSize: 15, fontWeight: '600' as const, fontFamily: FONT },
    footnoteSemiBold: { fontSize: 13, fontWeight: '600' as const, fontFamily: FONT },
    caption1SemiBold: { fontSize: 12, fontWeight: '600' as const, fontFamily: FONT },
    caption2SemiBold: { fontSize: 11, fontWeight: '600' as const, fontFamily: FONT },
    title3Bold: { fontSize: 20, fontWeight: '700' as const, fontFamily: FONT },
    headlineBold: { fontSize: 17, fontWeight: '700' as const, fontFamily: FONT },
    bodyBold: { fontSize: 17, fontWeight: '700' as const, fontFamily: FONT },
    calloutBold: { fontSize: 16, fontWeight: '700' as const, fontFamily: FONT },
    subheadBold: { fontSize: 15, fontWeight: '700' as const, fontFamily: FONT },
    footnoteBold: { fontSize: 13, fontWeight: '700' as const, fontFamily: FONT },
    caption1Bold: { fontSize: 12, fontWeight: '700' as const, fontFamily: FONT },
    caption2Bold: { fontSize: 11, fontWeight: '700' as const, fontFamily: FONT },
  },
  fontFamily: {
    regular: FONT,
    medium: FONT,
    semiBold: FONT,
    bold: FONT,
    mono: 'Courier',
  },
  shadows: {
    xs: { shadowColor: '#000', shadowOpacity: 0, shadowOffset: { width: 0, height: 1 }, shadowRadius: 2 },
    sm: { shadowColor: '#000', shadowOpacity: 0, shadowOffset: { width: 0, height: 2 }, shadowRadius: 4 },
    md: { shadowColor: '#000', shadowOpacity: 0, shadowOffset: { width: 0, height: 4 }, shadowRadius: 8 },
    lg: { shadowColor: '#000', shadowOpacity: 0, shadowOffset: { width: 0, height: 8 }, shadowRadius: 16 },
    xl: { shadowColor: '#000', shadowOpacity: 0, shadowOffset: { width: 0, height: 16 }, shadowRadius: 24 },
  },
  button: {
    ...SHARED_LIGHTING,
    glowOpacity: 0.1,
    soft: {
      background: '#2C2C2E', backgroundHover: '#3A3A3C',
      border: '#48484A', text: '#FFFFFF',
    },
    ghost: {
      background: 'transparent', backgroundHover: 'rgba(255,255,255,0.08)',
      border: '#48484A', borderHover: '#636366', text: '#FFFFFF',
    },
    accent: {
      radialStops: RADIAL_STOPS_PLACEHOLDER,
      hotspotStops: HOTSPOT_STOPS_PLACEHOLDER,
      glowColor: '#0A84FF',
    },
    gain: {
      radialStops: RADIAL_STOPS_PLACEHOLDER,
      hotspotStops: HOTSPOT_STOPS_PLACEHOLDER,
      glowColor: '#30D158',
    },
    loss: {
      radialStops: RADIAL_STOPS_PLACEHOLDER,
      hotspotStops: HOTSPOT_STOPS_PLACEHOLDER,
      glowColor: '#FF453A',
    },
    warn: {
      radialStops: RADIAL_STOPS_PLACEHOLDER,
      hotspotStops: HOTSPOT_STOPS_PLACEHOLDER,
      glowColor: '#FFD60A',
    },
  },
  card: {
    blurIntensity: 40,
    blurTint: 'dark' as const,
    shadowColor: '#000000',
    innerHighlight: 'rgba(255,255,255,0.08)',
  },
  nav: {
    indicatorBg: '#0A84FF',
    activeIcon: '#1C1C1E',
    activeLabel: '#FFFFFF',
    borderTop: 'rgba(255,255,255,0.14)',
    borderSide: 'rgba(255,255,255,0.08)',
    borderBottom: 'rgba(255,255,255,0.04)',
    fabGradient: ['#0A84FF', '#1A3A5C'] as const,
    fabIcon: '#1C1C1E',
    fabShadow: '#0A84FF',
    fabBorder: 'rgba(255,255,255,0.12)',
  },
  chart: {
    gain: '#30D158',
    loss: '#FF453A',
    gainFill: 'rgba(48,209,88,0.12)',
    lossFill: 'rgba(255,69,58,0.12)',
    neutral: '#8E8E93',
    volumeOpacity: 0.5,
    wickUp: '#30D158',
    wickDown: '#FF453A',
    volumeUp: 'rgba(48,209,88,0.5)',
    volumeDown: 'rgba(255,69,58,0.5)',
    grid: '#2C2C2E',
    crosshair: '#636366',
    background: '#000000',
    indicators: {},
    gainCB: '#30D158',
    lossCB: '#FF453A',
    gainFillCB: 'rgba(48,209,88,0.12)',
    lossFillCB: 'rgba(255,69,58,0.12)',
  },
  screenBg: {
    colors: ['transparent', 'rgba(10,16,34,0.60)'],
    start: { x: 0.5, y: 0 },
    end: { x: 0.5, y: 1 },
  },
};

export const useUnistyles = () => ({ theme, rt: {} });

export const UnistylesRuntime = {
  setTheme: jest.fn(),
};

// StyleSheet.create — accept both (theme => obj) and plain obj forms.
// Strips out function-valued style entries since RNStyleSheet.create cannot handle them.
export const StyleSheet = {
  hairlineWidth: 0.5,
  absoluteFill: { position: 'absolute' as const, top: 0, left: 0, right: 0, bottom: 0 },
  create: (input: ((t: typeof theme) => object) | object) => {
    const resolved = typeof input === 'function' ? input(theme) : input;
    // RNStyleSheet.create can't handle function values — filter them out
    const plain: Record<string, object> = {};
    for (const [key, value] of Object.entries(resolved)) {
      if (typeof value !== 'function') {
        plain[key] = value as object;
      }
    }
    const rnStyles = RNStyleSheet.create(plain);
    // Re-attach function values so callers can still invoke them
    for (const [key, value] of Object.entries(resolved)) {
      if (typeof value === 'function') {
        (rnStyles as Record<string, unknown>)[key] = value;
      }
    }
    return rnStyles;
  },
};
