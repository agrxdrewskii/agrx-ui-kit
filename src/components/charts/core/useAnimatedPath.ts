// src/components/charts/core/useAnimatedPath.ts
// Hook that animates between chart paths when data changes (e.g., timeframe switch).
// Uses Skia interpolatePaths with Reanimated for 60fps path morphing.
//
// The trick: both paths must have the same number of verbs/points.
// We resample all data to a fixed SAMPLE_COUNT before building paths,
// ensuring structural compatibility for interpolation.

import { useEffect, useRef, useMemo } from 'react';
import { Skia } from '@shopify/react-native-skia';
import type { SkPath } from '@shopify/react-native-skia';
import { interpolatePaths } from '@shopify/react-native-skia';
import {
  useSharedValue,
  useDerivedValue,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import type { TimeSeriesPoint, ChartPadding } from './chartTypes';
import type { ChartScales } from './useChartScales';

/** Fixed sample count — both old and new paths are resampled to this count */
const SAMPLE_COUNT = 200;

const MORPH_DURATION = 350;
const MORPH_EASING = Easing.inOut(Easing.cubic);

interface UseAnimatedPathOptions {
  data: TimeSeriesPoint[];
  scales: ChartScales | null;
  padding: ChartPadding;
  height: number;
}

export interface AnimatedPathResult {
  /** Animated line path (use as Skia Path value) */
  linePath: SkPath;
  /** Animated area path (use as Skia Path value) */
  areaPath: SkPath;
  /** Whether animation is currently running */
  isAnimating: boolean;
}

/**
 * Resample data to exactly `count` evenly-spaced points.
 * Preserves first and last values for accurate gain/loss coloring.
 */
function resampleData(
  data: TimeSeriesPoint[],
  count: number,
): TimeSeriesPoint[] {
  if (data.length <= 1) return data;
  if (data.length === count) return data;

  const result: TimeSeriesPoint[] = [];
  const step = (data.length - 1) / (count - 1);

  for (let i = 0; i < count; i++) {
    const exactIdx = i * step;
    const lo = Math.floor(exactIdx);
    const hi = Math.min(lo + 1, data.length - 1);
    const frac = exactIdx - lo;

    const loPoint = data[lo]!;
    const hiPoint = data[hi]!;

    result.push({
      timestamp: loPoint.timestamp + (hiPoint.timestamp - loPoint.timestamp) * frac,
      value: loPoint.value + (hiPoint.value - loPoint.value) * frac,
    });
  }

  return result;
}

/**
 * Build a cubic Bézier line path from pixel points (same algorithm as usePathBuilder).
 */
function buildCubicPath(points: Array<{ x: number; y: number }>): SkPath {
  const path = Skia.Path.Make();
  const n = points.length;
  if (n === 0) return path;

  path.moveTo(points[0]!.x, points[0]!.y);
  if (n < 3) {
    for (let i = 1; i < n; i++) path.lineTo(points[i]!.x, points[i]!.y);
    return path;
  }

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

function buildPaths(
  data: TimeSeriesPoint[],
  scales: ChartScales,
  padding: ChartPadding,
  height: number,
): { linePath: SkPath; areaPath: SkPath } {
  const sampled = resampleData(data, SAMPLE_COUNT);
  const points = sampled.map((d) => ({
    x: scales.xScale(d.timestamp),
    y: scales.yScale(d.value),
  }));

  const linePath = buildCubicPath(points);
  const areaPath = linePath.copy();

  const bottomY = height - padding.bottom;
  const lastPt = points[points.length - 1]!;
  const firstPt = points[0]!;
  areaPath.lineTo(lastPt.x, bottomY);
  areaPath.lineTo(firstPt.x, bottomY);
  areaPath.close();

  return { linePath, areaPath };
}

export function useAnimatedPath({
  data,
  scales,
  padding,
  height,
}: UseAnimatedPathOptions): AnimatedPathResult | null {
  const progress = useSharedValue(1);
  const prevLinePathRef = useRef<SkPath | null>(null);
  const prevAreaPathRef = useRef<SkPath | null>(null);

  // Build current paths from data
  const currentPaths = useMemo(() => {
    if (!scales || data.length < 2) return null;
    return buildPaths(data, scales, padding, height);
  }, [data, scales, padding, height]);

  // When data changes, cache old path and animate progress 0→1
  useEffect(() => {
    if (!currentPaths) return;

    // On first render, no animation — just show immediately
    if (prevLinePathRef.current === null) {
      prevLinePathRef.current = currentPaths.linePath;
      prevAreaPathRef.current = currentPaths.areaPath;
      progress.value = 1;
      return;
    }

    // Cache the old path before it gets overwritten
    // Note: we need the previous path to have the same verb structure
    // Since both are built with SAMPLE_COUNT points, they're compatible
    progress.value = 0;
    progress.value = withTiming(1, {
      duration: MORPH_DURATION,
      easing: MORPH_EASING,
    });

    // After animation completes, update prev refs
    const timeout = setTimeout(() => {
      prevLinePathRef.current = currentPaths.linePath;
      prevAreaPathRef.current = currentPaths.areaPath;
    }, MORPH_DURATION + 50);

    return () => clearTimeout(timeout);
  }, [currentPaths, progress]);

  // Animated interpolated paths
  const animatedLinePath = useDerivedValue(() => {
    'worklet';
    if (!prevLinePathRef.current || !currentPaths) {
      return currentPaths?.linePath ?? Skia.Path.Make();
    }
    if (progress.value >= 1) return currentPaths.linePath;
    if (progress.value <= 0) return prevLinePathRef.current;

    return interpolatePaths(
      progress.value,
      [0, 1],
      [prevLinePathRef.current, currentPaths.linePath],
    );
  }, [progress, currentPaths]);

  const animatedAreaPath = useDerivedValue(() => {
    'worklet';
    if (!prevAreaPathRef.current || !currentPaths) {
      return currentPaths?.areaPath ?? Skia.Path.Make();
    }
    if (progress.value >= 1) return currentPaths.areaPath;
    if (progress.value <= 0) return prevAreaPathRef.current;

    return interpolatePaths(
      progress.value,
      [0, 1],
      [prevAreaPathRef.current, currentPaths.areaPath],
    );
  }, [progress, currentPaths]);

  if (!currentPaths) return null;

  return {
    linePath: animatedLinePath.value,
    areaPath: animatedAreaPath.value,
    isAnimating: progress.value < 1,
  };
}
