// __mocks__/react-native-unistyles.ts
// Minimal mock so tests never touch native unistyles bindings

import { StyleSheet as RNStyleSheet } from 'react-native';

const FONT = 'System';

const theme = {
  colors: {
    background: '#000000',
    secondaryBackground: '#1C1C1E',
    tertiaryBackground: '#2C2C2E',
    label: '#FFFFFF',
    secondaryLabel: '#EBEBF5',
    tertiaryLabel: '#5B7694',
    separator: '#38383A',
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
  },
  spacing: {
    p1: 4, p2: 8, p3: 12, p4: 16, p5: 20, p6: 24,
    p8: 32, p10: 40, p12: 48,
    buttonPx: 20, buttonPy: 12,
    screenPx: 20,
  },
  radii: { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, full: 9999 },
  sizes: {
    avatarXs: 24,
    avatarSm: 32,
    avatarMd: 40,
    avatarLg: 56,
    avatarXl: 80,
    iconXs: 12,
    iconSm: 16,
    iconMd: 20,
    iconLg: 24,
    iconXl: 32,
    touchTarget: 44,
    touchTargetSm: 36,
    touchTargetLg: 52,
    statusDot: 6,
    sparklineHeight: 32,
    sparklineWidth: 56,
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
    xs: { shadowOpacity: 0 },
    sm: { shadowOpacity: 0 },
    md: { shadowOpacity: 0 },
    lg: { shadowOpacity: 0 },
    xl: { shadowOpacity: 0 },
  },
    button: {
      soft: { background: '#2C2C2E', backgroundHover: '#3A3A3C', border: '#48484A', text: '#FFFFFF' },
      ghost: { background: 'transparent', backgroundHover: 'rgba(255,255,255,0.08)', border: '#48484A', borderHover: '#636366', text: '#FFFFFF' },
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
  };

export const useUnistyles = () => ({ theme, rt: {} });

export const UnistylesRuntime = {
  setTheme: jest.fn(),
};

// StyleSheet.create — accept both (theme => obj) and plain obj forms.
// Strips out function-valued style entries (e.g. `container: (v) => ({...})`)
// since RNStyleSheet.create cannot handle them; callers access them directly.
export const StyleSheet = {
  hairlineWidth: 0.5,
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
