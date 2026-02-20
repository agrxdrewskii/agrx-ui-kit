// src/components/charts/core/useChartScales.ts
// Returns { xScale, yScale } from d3-scale, auto-computed from data + dimensions.

import { useMemo } from 'react';
import { scaleLinear, scaleTime } from 'd3-scale';
import type { TimeSeriesPoint, ChartPadding } from './chartTypes';

export interface ChartScales {
  xScale: (timestamp: number) => number;
  yScale: (value: number) => number;
  /** Inverse: pixel X → timestamp */
  xInvert: (px: number) => number;
  /** Inverse: pixel Y → value */
  yInvert: (px: number) => number;
  /** The plotable area dimensions (after padding) */
  plotWidth: number;
  plotHeight: number;
}

interface UseChartScalesOptions {
  data: TimeSeriesPoint[];
  width: number;
  height: number;
  padding: ChartPadding;
  /** Extra Y-axis padding as a fraction of the range (default 0.05 = 5%) */
  yPaddingFraction?: number;
}

export function useChartScales({
  data,
  width,
  height,
  padding,
  yPaddingFraction = 0.05,
}: UseChartScalesOptions): ChartScales | null {
  return useMemo(() => {
    if (data.length === 0 || width <= 0 || height <= 0) return null;

    const plotWidth = width - padding.left - padding.right;
    const plotHeight = height - padding.top - padding.bottom;

    if (plotWidth <= 0 || plotHeight <= 0) return null;

    // X domain: timestamp range
    const timestamps = data.map((d) => d.timestamp);
    const xMin = Math.min(...timestamps);
    const xMax = Math.max(...timestamps);

    // Y domain: value range with padding
    const values = data.map((d) => d.value);
    let yMin = Math.min(...values);
    let yMax = Math.max(...values);

    // Prevent flat line (yMin === yMax)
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
      .range([padding.top + plotHeight, padding.top]); // inverted: higher value = lower Y

    const xScale = (timestamp: number): number =>
      xScaleD3(new Date(timestamp)) as number;

    const yScale = (value: number): number => yScaleD3(value) as number;

    const xInvert = (px: number): number =>
      (xScaleD3.invert(px) as Date).getTime();

    const yInvert = (px: number): number => yScaleD3.invert(px) as number;

    return { xScale, yScale, xInvert, yInvert, plotWidth, plotHeight };
  }, [data, width, height, padding, yPaddingFraction]);
}
