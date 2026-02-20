// src/components/charts/composites/SparklineChart.tsx
// Minimal inline chart — no grid, no axes, no crosshair.
// Gain/loss auto-color. For list items, share cards, etc.

import React, { memo, useMemo, useState, useCallback } from 'react';
import { View, LayoutChangeEvent } from 'react-native';
import { useChartColors } from '../core/useChartColors';
import type { TimeSeriesPoint } from '../core/chartTypes';
import { SPARKLINE_PADDING } from '../core/chartTypes';
import { ChartCanvas } from '../core/ChartCanvas';
import { useChartScales } from '../core/useChartScales';
import { usePathBuilder } from '../core/usePathBuilder';
import { ChartPath } from '../primitives/ChartPath';

export interface SparklineChartProps {
  data: TimeSeriesPoint[];
  /** Height in pixels (default 48) */
  height?: number;
  /** Override line color (default: auto gain/loss) */
  color?: string;
  /** Stroke width (default 1.5) */
  strokeWidth?: number;
}

function SparklineChartComponent({
  data,
  height = 48,
  color: colorOverride,
  strokeWidth = 1.5,
}: SparklineChartProps): React.JSX.Element | null {
  const chartColors = useChartColors();
  const [width, setWidth] = useState(0);

  const onLayout = useCallback((e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width;
    if (w > 0) setWidth(w);
  }, []);

  const isGain = useMemo(() => {
    if (data.length < 2) return true;
    const first = data[0]!;
    const last = data[data.length - 1]!;
    return last.value >= first.value;
  }, [data]);

  const lineColor = colorOverride ?? (isGain ? chartColors.gain : chartColors.loss);

  const scales = useChartScales({
    data,
    width,
    height,
    padding: SPARKLINE_PADDING,
  });

  const paths = usePathBuilder({
    data,
    scales,
    padding: SPARKLINE_PADDING,
    height,
  });

  if (data.length < 2) return null;

  return (
    <View onLayout={onLayout} style={{ height, width: '100%' }}>
      {width > 0 && (
        <ChartCanvas height={height}>
          {paths && (
            <ChartPath
              linePath={paths.linePath}
              strokeColor={lineColor}
              strokeWidth={strokeWidth}
              height={height}
            />
          )}
        </ChartCanvas>
      )}
    </View>
  );
}

SparklineChartComponent.displayName = 'SparklineChart';

export const SparklineChart = memo(SparklineChartComponent);
