// __mocks__/react-native-unistyles.ts
// Minimal mock so tests never touch native unistyles bindings

import { StyleSheet as RNStyleSheet } from 'react-native';

const theme = {
  colors: {
    background: '#000000',
    secondaryBackground: '#1C1C1E',
    tertiaryBackground: '#2C2C2E',
    label: '#FFFFFF',
    secondaryLabel: '#EBEBF5',
    separator: '#38383A',
    accent: '#0A84FF',
    accentSecondary: '#0071EB',
    accentButtonText: '#FFFFFF',
    gain: '#30D158',
    gainPressed: '#28B34A',
    loss: '#FF453A',
    lossPressed: '#E03530',
    warn: '#FFD60A',
    warnPressed: '#E6C109',
    inputBorder: '#48484A',
    overlay: 'rgba(0,0,0,0.5)',
  },
  spacing: {
    p1: 4, p2: 8, p3: 12, p4: 16, p5: 20, p6: 24,
    buttonPx: 20, buttonPy: 12,
  },
  radii: { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, full: 9999 },
  sizes: { avatarMd: 36 },
  typography: {
    body: { fontSize: 17, lineHeight: 22 },
    headline: { fontSize: 17, fontWeight: '600' as const, lineHeight: 22 },
    display: { fontSize: 40, lineHeight: 48 },
    hero: { fontSize: 32, lineHeight: 40 },
    largeTitle: { fontSize: 34, lineHeight: 41 },
    title1: { fontSize: 28, lineHeight: 34 },
    title2: { fontSize: 22, lineHeight: 28 },
    title3: { fontSize: 20, lineHeight: 25 },
    callout: { fontSize: 16, lineHeight: 21 },
    subhead: { fontSize: 15, lineHeight: 20 },
    footnote: { fontSize: 13, lineHeight: 18 },
    caption1: { fontSize: 12, lineHeight: 16 },
    caption2: { fontSize: 11, lineHeight: 13 },
    bodyMedium: { fontSize: 17, fontWeight: '500' as const },
    calloutMedium: { fontSize: 16, fontWeight: '500' as const },
    footnoteMedium: { fontSize: 13, fontWeight: '500' as const },
    caption1Medium: { fontSize: 12, fontWeight: '500' as const },
    title3SemiBold: { fontSize: 20, fontWeight: '600' as const },
    headlineSemiBold: { fontSize: 17, fontWeight: '600' as const },
    bodySemiBold: { fontSize: 17, fontWeight: '600' as const },
    calloutSemiBold: { fontSize: 16, fontWeight: '600' as const },
    subheadSemiBold: { fontSize: 15, fontWeight: '600' as const },
    footnoteSemiBold: { fontSize: 13, fontWeight: '600' as const },
    caption1SemiBold: { fontSize: 12, fontWeight: '600' as const },
    caption2SemiBold: { fontSize: 11, fontWeight: '600' as const },
    title3Bold: { fontSize: 20, fontWeight: '700' as const },
    headlineBold: { fontSize: 17, fontWeight: '700' as const },
    bodyBold: { fontSize: 17, fontWeight: '700' as const },
    calloutBold: { fontSize: 16, fontWeight: '700' as const },
    subheadBold: { fontSize: 15, fontWeight: '700' as const },
    footnoteBold: { fontSize: 13, fontWeight: '700' as const },
    caption1Bold: { fontSize: 12, fontWeight: '700' as const },
    caption2Bold: { fontSize: 11, fontWeight: '700' as const },
  },
  shadows: { xl: { shadowOpacity: 0 } },
  button: {
    soft: { background: '#2C2C2E', backgroundHover: '#3A3A3C', border: '#48484A', text: '#FFFFFF' },
    ghost: { background: 'transparent', backgroundHover: 'rgba(255,255,255,0.08)', border: '#48484A', borderHover: '#636366', text: '#FFFFFF' },
  },
};

export const useUnistyles = () => ({ theme, rt: {} });

export const UnistylesRuntime = {
  setTheme: jest.fn(),
};

// StyleSheet.create — accept both (theme => obj) and plain obj forms
export const StyleSheet = {
  create: (input: ((t: typeof theme) => object) | object) => {
    const resolved = typeof input === 'function' ? input(theme) : input;
    return RNStyleSheet.create(resolved as Parameters<typeof RNStyleSheet.create>[0]);
  },
};
