// src/components/charts/core/usePathBuilder.ts
// Builds Skia Path objects from time-series data + scales.
// Uses cubic Bézier (cubicTo) for smooth curves.
// Handles pixel-ratio downsampling for 1000+ points.

import { useMemo } from 'react';
import { Skia } from '@shopify/react-native-skia';
import type { SkPath } from '@shopify/react-native-skia';
import type { TimeSeriesPoint, ChartPadding } from './chartTypes';
import type { ChartScales } from './useChartScales';

const PIXEL_RATIO = 2; // One sample per 2 pixels

interface UsePathBuilderOptions {
  data: TimeSeriesPoint[];
  scales: ChartScales | null;
  padding: ChartPadding;
  height: number;
}

interface PathBuilderResult {
  /** Stroke-only line path */
  linePath: SkPath;
  /** Closed path for gradient area fill (line → bottom-right → bottom-left) */
  areaPath: SkPath;
}

/**
 * Downsample data to at most one point per PIXEL_RATIO pixels.
 * Preserves first and last points for accurate gain/loss coloring.
 */
function downsample(
  data: TimeSeriesPoint[],
  plotWidth: number,
): TimeSeriesPoint[] {
  const maxPoints = Math.ceil(plotWidth / PIXEL_RATIO);
  if (data.length <= maxPoints) return data;

  const step = (data.length - 1) / (maxPoints - 1);
  const result: TimeSeriesPoint[] = [];

  for (let i = 0; i < maxPoints; i++) {
    const idx = Math.round(i * step);
    const point = data[idx];
    if (point) result.push(point);
  }

  return result;
}

/**
 * Build a smooth cubic Bézier path through the given points.
 * Control points are calculated using the Catmull-Rom → Bézier conversion
 * with a tension of 0 (smooth interpolation).
 */
function buildCubicPath(
  points: Array<{ x: number; y: number }>,
): SkPath {
  const path = Skia.Path.Make();
  const n = points.length;

  if (n === 0) return path;

  const first = points[0]!;
  path.moveTo(first.x, first.y);

  if (n === 1) return path;

  if (n === 2) {
    const second = points[1]!;
    path.lineTo(second.x, second.y);
    return path;
  }

  // Catmull-Rom to cubic Bézier conversion
  for (let i = 0; i < n - 1; i++) {
    const p0 = points[Math.max(i - 1, 0)]!;
    const p1 = points[i]!;
    const p2 = points[i + 1]!;
    const p3 = points[Math.min(i + 2, n - 1)]!;

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    path.cubicTo(cp1x, cp1y, cp2x, cp2y, p2.x, p2.y);
  }

  return path;
}

export function usePathBuilder({
  data,
  scales,
  padding,
  height,
}: UsePathBuilderOptions): PathBuilderResult | null {
  return useMemo(() => {
    if (!scales || data.length < 2) return null;

    const sampled = downsample(data, scales.plotWidth);

    // Map data to pixel coordinates
    const points = sampled.map((d) => ({
      x: scales.xScale(d.timestamp),
      y: scales.yScale(d.value),
    }));

    // Build stroke path
    const linePath = buildCubicPath(points);

    // Build area path (closed below the line)
    const areaPath = linePath.copy();
    const bottomY = height - padding.bottom;
    const lastPoint = points[points.length - 1]!;
    const firstPoint = points[0]!;

    areaPath.lineTo(lastPoint.x, bottomY);
    areaPath.lineTo(firstPoint.x, bottomY);
    areaPath.close();

    return { linePath, areaPath };
  }, [data, scales, padding, height]);
}
