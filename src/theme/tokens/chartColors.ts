// src/theme/tokens/chartColors.ts
// Chart-specific color tokens optimized for trading chart rendering
// Follows TradingView/industry best practices for reduced eye strain

export interface ChartColorScheme {
  background: string;
  grid: string;
  crosshair: string;
  gain: string;
  loss: string;
  gainFill: string;
  lossFill: string;
  neutral: string;
  wickUp: string;
  wickDown: string;
  volumeUp: string;
  volumeDown: string;
  indicators: {
    primary: string;
    secondary: string;
    tertiary: string;
    quaternary: string;
    volume: string;
  };
}

export const chartColorSchemes: Record<string, ChartColorScheme> = {
  dark: {
    background:     '#0D1117',
    grid:          'rgba(255, 255, 255, 0.06)',
    crosshair:     '#708BA8',
    gain:          '#00C087',
    loss:          '#FF4D4F',
    gainFill:      'rgba(0, 192, 135, 0.25)',
    lossFill:      'rgba(255, 77, 79, 0.25)',
    neutral:       '#708BA8',
    wickUp:        '#1E8A7A',
    wickDown:      '#C44242',
    volumeUp:      'rgba(0, 192, 135, 0.5)',
    volumeDown:    'rgba(255, 77, 79, 0.5)',
    indicators: {
      primary:    '#2196F3',   // Blue - SMA (20)
      secondary:  '#FF7121',   // Orange - EMA (12)
      tertiary:   '#8001FF',   // Purple - SMA (50/200)
      quaternary: '#26C6DA',   // Cyan - Bollinger
      volume:     'rgba(255, 255, 255, 0.15)',
    },
  },

  light: {
    background:     '#FAFAFA',
    grid:          'rgba(0, 0, 0, 0.06)',
    crosshair:     '#5B7694',
    gain:          '#0A8A4A',
    loss:          '#D42B2B',
    gainFill:      'rgba(10, 138, 74, 0.20)',
    lossFill:      'rgba(212, 43, 43, 0.20)',
    neutral:       '#5B7694',
    wickUp:        '#1E8A7A',
    wickDown:      '#C44242',
    volumeUp:      'rgba(10, 138, 74, 0.5)',
    volumeDown:    'rgba(212, 43, 43, 0.5)',
    indicators: {
      primary:    '#1976D2',
      secondary:  '#E65100',
      tertiary:   '#7B1FA2',
      quaternary: '#00838F',
      volume:     'rgba(0, 0, 0, 0.1)',
    },
  },

  oled: {
    background:     '#000000',
    grid:          'rgba(255, 255, 255, 0.08)',
    crosshair:     '#8AA2B8',
    gain:          '#00E09C',
    loss:          '#FF6B6B',
    gainFill:      'rgba(0, 224, 156, 0.28)',
    lossFill:      'rgba(255, 107, 107, 0.28)',
    neutral:       '#8AA2B8',
    wickUp:        '#1E8A7A',
    wickDown:      '#C44242',
    volumeUp:      'rgba(0, 224, 156, 0.5)',
    volumeDown:    'rgba(255, 107, 107, 0.5)',
    indicators: {
      primary:    '#2196F3',
      secondary:  '#FF7121',
      tertiary:   '#8001FF',
      quaternary: '#26C6DA',
      volume:     'rgba(255, 255, 255, 0.12)',
    },
  },

  // Colorblind-safe variants
  colorblind: {
    background:     '#0D1117',
    grid:          'rgba(255, 255, 255, 0.06)',
    crosshair:     '#708BA8',
    gain:          '#1976D2',   // Blue instead of green
    loss:          '#FF6D00',    // Orange instead of red
    gainFill:      'rgba(25, 118, 210, 0.25)',
    lossFill:      'rgba(255, 109, 0, 0.25)',
    neutral:       '#708BA8',
    wickUp:        '#1565C0',
    wickDown:      '#E65100',
    volumeUp:      'rgba(25, 118, 210, 0.5)',
    volumeDown:    'rgba(255, 109, 0, 0.5)',
    indicators: {
      primary:    '#2196F3',
      secondary:  '#FF7121',
      tertiary:   '#8001FF',
      quaternary: '#26C6DA',
      volume:     'rgba(255, 255, 255, 0.15)',
    },
  },
};

export type ChartColorSchemeName = keyof typeof chartColorSchemes;
