// src/components/charts/composites/ChartToolbar.tsx
// Horizontal toolbar: ChartTypeToggle + timeframe pills + indicator toggle.

import React, { memo } from 'react';
import { View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { IconButton } from '../../primitives/IconButton';
import { ChartTypeToggle } from './ChartTypeToggle';
import type { ChartType } from './ChartTypeToggle';
import { TimeframePill } from '../primitives/TimeframePill';
import type { Timeframe } from '../core/chartTypes';

export interface ChartToolbarProps {
  chartType: ChartType;
  onChartTypeChange: (type: ChartType) => void;
  chartTypeOptions?: ChartType[];
  timeframe: Timeframe;
  onTimeframeChange: (tf: Timeframe) => void;
  timeframes?: Timeframe[];
  showIndicators?: boolean;
  onToggleIndicators?: () => void;
  hideChartType?: boolean;
  hideIndicatorToggle?: boolean;
}

const DEFAULT_TIMEFRAMES: Timeframe[] = ['1D', '1W', '1M', '3M', '1Y', 'All'];

function ChartToolbarComponent({
  chartType,
  onChartTypeChange,
  chartTypeOptions = ['line', 'candle'],
  timeframe,
  onTimeframeChange,
  timeframes = DEFAULT_TIMEFRAMES,
  showIndicators = false,
  onToggleIndicators,
  hideChartType = false,
  hideIndicatorToggle = false,
}: ChartToolbarProps): React.JSX.Element {
  const { theme } = useUnistyles();

  return (
    <View style={styles.container}>
      {!hideChartType && (
        <ChartTypeToggle
          options={chartTypeOptions}
          selected={chartType}
          onChange={onChartTypeChange}
        />
      )}

      <View style={styles.timeframes}>
        {timeframes.map((tf) => {
          const isActive = tf === timeframe;
          return (
            <TimeframePill
              key={tf}
              label={tf}
              isActive={isActive}
              onPress={() => onTimeframeChange(tf)}
              activeColor={theme.colors.accent}
              activeBg={theme.colors.accentTint}
              inactiveColor={theme.colors.tertiaryLabel}
            />
          );
        })}
      </View>

      {!hideIndicatorToggle && onToggleIndicators && (
        <IconButton
          name="analytics-outline"
          size={20}
          onPress={onToggleIndicators}
          accessibilityLabel={showIndicators ? 'Hide indicators' : 'Show indicators'}
        />
      )}
    </View>
  );
}

ChartToolbarComponent.displayName = 'ChartToolbar';

export const ChartToolbar = memo(ChartToolbarComponent);

// ── Styles ──

const styles = StyleSheet.create((theme) => ({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
    paddingHorizontal: theme.spacing.p3,
    paddingVertical: theme.spacing.p1,
  },
  timeframes: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: theme.spacing.p1,
  },

}));
