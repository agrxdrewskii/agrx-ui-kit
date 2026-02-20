// src/components/charts/core/useOHLCScales.ts
// Scale hook for OHLCV data — Y domain computed from high/low range.

import { useMemo } from 'react';
import { scaleLinear, scaleTime } from 'd3-scale';
import type { OHLCVPoint, ChartPadding } from './chartTypes';
import type { ChartScales } from './useChartScales';

interface UseOHLCScalesOptions {
  data: OHLCVPoint[];
  width: number;
  height: number;
  padding: ChartPadding;
  yPaddingFraction?: number;
}

export function useOHLCScales({
  data,
  width,
  height,
  padding,
  yPaddingFraction = 0.05,
}: UseOHLCScalesOptions): ChartScales | null {
  return useMemo(() => {
    if (data.length === 0 || width <= 0 || height <= 0) return null;

    const plotWidth = width - padding.left - padding.right;
    const plotHeight = height - padding.top - padding.bottom;

    if (plotWidth <= 0 || plotHeight <= 0) return null;

    const timestamps = data.map((d) => d.timestamp);
    const xMin = Math.min(...timestamps);
    const xMax = Math.max(...timestamps);

    // Y domain from high/low across all candles
    let yMin = Math.min(...data.map((d) => d.low));
    let yMax = Math.max(...data.map((d) => d.high));

    if (yMin === yMax) {
      const offset = Math.abs(yMin) * 0.1 || 1;
      yMin -= offset;
      yMax += offset;
    }

    const yRange = yMax - yMin;
    const yPad = yRange * yPaddingFraction;

    const xScaleD3 = scaleTime()
      .domain([new Date(xMin), new Date(xMax)])
      .range([padding.left, padding.left + plotWidth]);

    const yScaleD3 = scaleLinear()
      .domain([yMin - yPad, yMax + yPad])
      .range([padding.top + plotHeight, padding.top]);

    const xScale = (timestamp: number): number =>
      xScaleD3(new Date(timestamp)) as number;
    const yScale = (value: number): number =>
      yScaleD3(value) as number;
    const xInvert = (px: number): number =>
      (xScaleD3.invert(px) as Date).getTime();
    const yInvert = (px: number): number =>
      yScaleD3.invert(px) as number;

    return { xScale, yScale, xInvert, yInvert, plotWidth, plotHeight };
  }, [data, width, height, padding, yPaddingFraction]);
}
