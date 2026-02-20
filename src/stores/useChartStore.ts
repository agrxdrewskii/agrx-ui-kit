// src/stores/useChartStore.ts
// Zustand store for chart state — selected indicators, chart type, timeframe.
// Shared across chart screens so preferences persist during navigation.

import { create } from 'zustand';
import type { ChartType } from '../components/charts/composites/ChartTypeToggle';
import type { Timeframe } from '../components/charts/core/chartTypes';

type IndicatorId = 'MA50' | 'EMA20' | 'EMA12' | 'MACD' | 'RSI' | 'VOL' | 'BB';

interface ChartState {
  /** Currently active chart type */
  chartType: ChartType;
  /** Currently selected timeframe */
  timeframe: Timeframe;
  /** Set of active indicator IDs */
  activeIndicators: IndicatorId[];
  /** Whether the indicator panel is visible */
  showIndicatorPanel: boolean;
  /** Colorblind mode — swaps gain/loss to blue/orange */
  colorblindMode: boolean;

  setChartType: (type: ChartType) => void;
  setTimeframe: (tf: Timeframe) => void;
  toggleIndicator: (id: IndicatorId) => void;
  toggleIndicatorPanel: () => void;
  clearIndicators: () => void;
  toggleColorblindMode: () => void;
}

export const useChartStore = create<ChartState>((set) => ({
  chartType: 'line',
  timeframe: '1M',
  activeIndicators: [],
  showIndicatorPanel: false,

  setChartType: (type) => set({ chartType: type }),
  setTimeframe: (tf) => set({ timeframe: tf }),

  toggleIndicator: (id) =>
    set((state) => ({
      activeIndicators: state.activeIndicators.includes(id)
        ? state.activeIndicators.filter((i) => i !== id)
        : [...state.activeIndicators, id],
    })),

  toggleIndicatorPanel: () =>
    set((state) => ({ showIndicatorPanel: !state.showIndicatorPanel })),

  clearIndicators: () => set({ activeIndicators: [] }),

  colorblindMode: false,
  toggleColorblindMode: () =>
    set((state) => ({ colorblindMode: !state.colorblindMode })),
}));
