// src/components/charts/core/useChartColors.ts
// Resolves chart colors from theme + colorblind mode setting.
// Single source of truth for all chart component colors.

import { useMemo } from 'react';
import { useUnistyles } from 'react-native-unistyles';
import { useChartStore } from '../../../stores/useChartStore';
import type { chartIndicators } from '../../../theme/tokens/colors';

export interface ChartColors {
  // Core price colors
  gain: string;
  loss: string;
  gainFill: string;
  lossFill: string;
  neutral: string;
  volumeOpacity: number;

  // Wick colors (15% darker than candle body)
  wickUp: string;
  wickDown: string;

  // Volume colors
  volumeUp: string;
  volumeDown: string;

  // Grid and crosshair
  grid: string;
  crosshair: string;

  // Background
  background: string;

  // Technical indicator color palette
  indicators: typeof chartIndicators;

  // Colorblind-safe alternatives
  gainCB: string;
  lossCB: string;
  gainFillCB: string;
  lossFillCB: string;
}

export function useChartColors(): ChartColors {
  const { theme } = useUnistyles();
  const colorblindMode = useChartStore((s) => s.colorblindMode);

  return useMemo(() => ({
    // Core price colors
    gain:          colorblindMode ? theme.chart.gainCB : theme.chart.gain,
    loss:          colorblindMode ? theme.chart.lossCB : theme.chart.loss,
    gainFill:      colorblindMode ? theme.chart.gainFillCB : theme.chart.gainFill,
    lossFill:      colorblindMode ? theme.chart.lossFillCB : theme.chart.lossFill,
    neutral:       theme.chart.neutral,
    volumeOpacity: theme.chart.volumeOpacity,

    // Wick colors
    wickUp:        theme.chart.wickUp,
    wickDown:      theme.chart.wickDown,

    // Volume colors
    volumeUp:      theme.chart.volumeUp,
    volumeDown:    theme.chart.volumeDown,

    // Grid and crosshair
    grid:          theme.chart.grid,
    crosshair:     theme.chart.crosshair,

    // Background
    background:    theme.chart.background,

    // Indicators
    indicators:    theme.chart.indicators,

    // Colorblind-safe alternatives (for reference)
    gainCB:        theme.chart.gainCB,
    lossCB:        theme.chart.lossCB,
    gainFillCB:    theme.chart.gainFillCB,
    lossFillCB:    theme.chart.lossFillCB,
  }), [theme.chart, colorblindMode]);
}
