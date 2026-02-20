// src/components/charts/composites/DonutChart.tsx
// Skia-based donut chart showing allocation slices with center label and legend.

import React, { memo, useMemo } from 'react';
import { View } from 'react-native';
import { Canvas, Path, Skia, Text as SkiaText, useFont } from '@shopify/react-native-skia';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text } from '../../primitives/Text';
import type { AllocationSlice } from '../core/chartTypes';

export interface DonutChartProps {
  /** Allocation slices — value is absolute, chart computes percentages */
  slices: AllocationSlice[];
  /** Outer diameter of the donut (default 160) */
  size?: number;
  /** Width of each arc stroke (default 20) */
  strokeWidth?: number;
  /** Center label text (e.g., "5 Assets" or "€48,352") */
  centerLabel?: string;
  /** Center sub-label (e.g., "Total Value") */
  centerSubLabel?: string;
  /** Show legend below the donut */
  showLegend?: boolean;
}

const GAP_DEGREES = 2; // gap between slices in degrees

function DonutChartComponent({
  slices,
  size = 160,
  strokeWidth = 20,
  centerLabel,
  centerSubLabel,
  showLegend = true,
}: DonutChartProps): React.JSX.Element | null {
  const { theme } = useUnistyles();

  const labelFont = useFont(
    require('@expo-google-fonts/inter/500Medium/Inter_500Medium.ttf'),
    14,
  );
  const subLabelFont = useFont(
    require('@expo-google-fonts/inter/400Regular/Inter_400Regular.ttf'),
    10,
  );

  const total = useMemo(
    () => slices.reduce((sum, s) => sum + s.value, 0),
    [slices],
  );

  const arcs = useMemo(() => {
    if (total === 0 || slices.length === 0) return [];

    const center = size / 2;
    const radius = (size - strokeWidth) / 2;
    const totalGap = GAP_DEGREES * slices.length;
    const availableDegrees = 360 - totalGap;

    const result: Array<{ path: ReturnType<typeof Skia.Path.Make>; color: string; percent: number; label: string }> = [];
    let currentAngle = -90; // Start from top

    for (const slice of slices) {
      const percent = slice.value / total;
      const sweepDegrees = percent * availableDegrees;

      const path = Skia.Path.Make();
      const startRad = (currentAngle * Math.PI) / 180;
      const _endRad = ((currentAngle + sweepDegrees) * Math.PI) / 180;

      // Build arc path manually
      const startX = center + radius * Math.cos(startRad);
      const startY = center + radius * Math.sin(startRad);

      path.moveTo(startX, startY);
      path.arcToOval(
        { x: center - radius, y: center - radius, width: radius * 2, height: radius * 2 },
        currentAngle,
        sweepDegrees,
        false,
      );

      result.push({
        path,
        color: slice.color,
        percent,
        label: slice.label,
      });

      currentAngle += sweepDegrees + GAP_DEGREES;
    }

    return result;
  }, [slices, total, size, strokeWidth]);

  if (slices.length === 0) return null;

  const center = size / 2;

  return (
    <View style={styles.container}>
      {/* Donut */}
      <View style={{ width: size, height: size, alignSelf: 'center' }}>
        <Canvas style={{ width: size, height: size }}>
          {arcs.map((arc) => (
            <Path
              key={arc.label}
              path={arc.path}
              style="stroke"
              strokeWidth={strokeWidth}
              strokeCap="round"
              color={arc.color}
            />
          ))}

          {/* Center label */}
          {labelFont && centerLabel && (
            <SkiaText
              x={center - (labelFont.measureText(centerLabel).width / 2)}
              y={center + (centerSubLabel ? -2 : 5)}
              text={centerLabel}
              font={labelFont}
              color={theme.colors.label}
            />
          )}
          {subLabelFont && centerSubLabel && (
            <SkiaText
              x={center - (subLabelFont.measureText(centerSubLabel).width / 2)}
              y={center + 14}
              text={centerSubLabel}
              font={subLabelFont}
              color={theme.colors.tertiaryLabel}
            />
          )}
        </Canvas>
      </View>

      {/* Legend */}
      {showLegend && (
        <View style={styles.legend}>
          {arcs.map((arc) => (
            <View key={arc.label} style={styles.legendRow}>
              <View style={[styles.legendDot, { backgroundColor: arc.color }]} />
              <Text variant="caption1" style={styles.legendLabel}>{arc.label}</Text>
              <Text variant="caption1" style={styles.legendPercent}>
                {(arc.percent * 100).toFixed(1)}%
              </Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

DonutChartComponent.displayName = 'DonutChart';

export const DonutChart = memo(DonutChartComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    gap: theme.spacing.p4,
  },
  legend: {
    gap: theme.spacing.p2,
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: theme.radii.full,
  },
  legendLabel: {
    color: theme.colors.label,
    flex: 1,
  },
  legendPercent: {
    color: theme.colors.secondaryLabel,
    fontFamily: theme.fontFamily.mono,
  },
}));
