// src/components/charts/core/useCrosshair.ts
// Maps finger X position to the nearest data point and its Y coordinate.
// Uses linear interpolation between data points (simpler and more reliable
// than cubic solver for crosshair snapping — the visual path uses cubicTo
// but the crosshair snaps to actual data points, not interpolated curve positions).

import { useDerivedValue } from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import type { TimeSeriesPoint, ChartPadding } from './chartTypes';

export interface CrosshairResult {
  /** Pixel X of the snapped data point */
  cx: SharedValue<number>;
  /** Pixel Y of the snapped data point */
  cy: SharedValue<number>;
  /** Index into the data array */
  dataIndex: SharedValue<number>;
}

interface UseCrosshairOptions {
  data: TimeSeriesPoint[];
  fingerX: SharedValue<number>;
  isActive: SharedValue<boolean>;
  /** Scale functions — passed as pre-computed pixel arrays for worklet compatibility */
  xPositions: number[];
  yPositions: number[];
  padding: ChartPadding;
  plotWidth: number;
}

/**
 * Pre-compute pixel positions for each data point on the JS thread.
 * These arrays are then used inside the worklet for O(1) lookup.
 */
export function precomputePositions(
  data: TimeSeriesPoint[],
  xScale: (t: number) => number,
  yScale: (v: number) => number,
): { xPositions: number[]; yPositions: number[] } {
  const xPositions = data.map((d) => xScale(d.timestamp));
  const yPositions = data.map((d) => yScale(d.value));
  return { xPositions, yPositions };
}

export function useCrosshair({
  data: _data,
  fingerX,
  isActive,
  xPositions,
  yPositions,
  padding,
  plotWidth,
}: UseCrosshairOptions): CrosshairResult {
  // Find nearest data point index based on fingerX
  const dataIndex = useDerivedValue(() => {
    'worklet';
    if (!isActive.value || xPositions.length === 0 || plotWidth <= 0) return 0;

    const x = fingerX.value;
    const n = xPositions.length;

    // Clamp to data range
    if (n === 1) return 0;

    // Binary-ish: since xPositions are sorted, linear scan from proportional guess
    const fraction = Math.max(0, Math.min(1, (x - padding.left) / plotWidth));
    let idx = Math.round(fraction * (n - 1));
    idx = Math.max(0, Math.min(n - 1, idx));

    // Refine: check neighbors for closest
    let bestIdx = idx;
    let bestDist = Math.abs((xPositions[idx] ?? 0) - x);

    if (idx > 0) {
      const d = Math.abs((xPositions[idx - 1] ?? 0) - x);
      if (d < bestDist) {
        bestIdx = idx - 1;
        bestDist = d;
      }
    }
    if (idx < n - 1) {
      const d = Math.abs((xPositions[idx + 1] ?? 0) - x);
      if (d < bestDist) {
        bestIdx = idx + 1;
      }
    }

    return bestIdx;
  }, [fingerX, isActive, xPositions, plotWidth, padding.left]);

  const cx = useDerivedValue(() => {
    'worklet';
    return xPositions[dataIndex.value] ?? 0;
  }, [dataIndex, xPositions]);

  const cy = useDerivedValue(() => {
    'worklet';
    return yPositions[dataIndex.value] ?? 0;
  }, [dataIndex, yPositions]);

  return { cx, cy, dataIndex };
}
