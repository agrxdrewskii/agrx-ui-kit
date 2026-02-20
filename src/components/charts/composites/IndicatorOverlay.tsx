// src/components/charts/composites/IndicatorOverlay.tsx
// Renders technical indicators (SMA, EMA, Bollinger Bands) as overlay paths.

// src/components/charts/composites/IndicatorOverlay.tsx
// Renders technical indicators (SMA, EMA, Bollinger Bands) as overlay paths.

import React, { memo, useMemo } from 'react';
import { Skia } from '@shopify/react-native-skia';
import { useChartColors } from '../core/useChartColors';
import { ChartPath } from '../primitives/ChartPath';
import type { IndicatorData } from '../core/indicators';

export interface IndicatorOverlayProps {
  /** Source data values (close prices), used to compute indicator offset alignment */
  data: number[];
  /** Source data timestamps, parallel to data — used for X positioning */
  timestamps: number[];
  xScale: (value: number) => number;
  yScale: (value: number) => number;
  plotWidth: number;
  height: number;
  indicators: IndicatorData;
  /** Chart padding for proper path clipping */
  padding?: { top: number; bottom: number };
}

function IndicatorOverlayComponent({
  data,
  timestamps,
  xScale,
  yScale,
  plotWidth: _plotWidth,
  height,
  indicators,
  padding: _padding = { top: 0, bottom: 0 },
}: IndicatorOverlayProps): React.JSX.Element | null {
  const chartColors = useChartColors();

  const indicatorPaths = useMemo(() => {
    const paths: React.ReactNode[] = [];

    if (!data || data.length === 0) {
      return paths;
    }

    // Build a Skia path from indicator values, aligned to source timestamps.
    // Indicator arrays are shorter than source data due to lookback periods,
    // so we offset into the timestamps array to align correctly.
    const buildLineFromValues = (values: number[], sourceLength?: number) => {
      const path = Skia.Path.Make();
      const len = sourceLength ?? data.length;
      const offset = len - values.length;
      let started = false;

      for (let i = 0; i < values.length; i++) {
        const value = values[i];
        if (value === undefined || value === null) continue;

        const ts = timestamps[i + offset];
        if (ts === undefined) continue;

        const x = xScale(ts);
        const y = yScale(value);

        if (!started) {
          path.moveTo(x, y);
          started = true;
        } else {
          path.lineTo(x, y);
        }
      }

      return path;
    };

    if (indicators.sma && indicators.sma.length > 0) {
      const linePath = buildLineFromValues(indicators.sma);

      paths.push(
        <ChartPath
          key="sma"
          linePath={linePath}
          strokeColor={chartColors.indicators.blue}
          strokeWidth={2}
          height={height}
        />,
      );
    }

    if (indicators.ema && indicators.ema.length > 0) {
      const linePath = buildLineFromValues(indicators.ema);

      paths.push(
        <ChartPath
          key="ema"
          linePath={linePath}
          strokeColor={chartColors.indicators.orange}
          strokeWidth={2}
          height={height}
        />,
      );
    }

    if (indicators.bollingerBands && indicators.bollingerBands.length > 0) {
      const bbData = indicators.bollingerBands;

      const upperPath = buildLineFromValues(bbData.map((b) => b.upper));
      const middlePath = buildLineFromValues(bbData.map((b) => b.middle));
      const lowerPath = buildLineFromValues(bbData.map((b) => b.lower));

      paths.push(
        <ChartPath
          key="bb-upper"
          linePath={upperPath}
          strokeColor={chartColors.indicators.cyan}
          strokeWidth={1.5}
          height={height}
        />,
      );

      paths.push(
        <ChartPath
          key="bb-middle"
          linePath={middlePath}
          strokeColor={chartColors.indicators.purple}
          strokeWidth={1}
          height={height}
        />,
      );

      paths.push(
        <ChartPath
          key="bb-lower"
          linePath={lowerPath}
          strokeColor={chartColors.indicators.cyan}
          strokeWidth={1.5}
          height={height}
        />,
      );
    }

    return paths;
  }, [indicators, data, timestamps, xScale, yScale, height, chartColors]);

  if (indicatorPaths.length === 0) {
    return null;
  }

  return <>{indicatorPaths}</>;
}

IndicatorOverlayComponent.displayName = 'IndicatorOverlay';

export const IndicatorOverlay = memo(IndicatorOverlayComponent);
