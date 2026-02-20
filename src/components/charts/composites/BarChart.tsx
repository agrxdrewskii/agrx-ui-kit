// src/components/charts/composites/BarChart.tsx
// Vertical bar chart with rounded top corners, axis labels, and entry animation.

import React, { memo, useMemo, useState, useCallback, useEffect } from 'react';
import { View, LayoutChangeEvent } from 'react-native';
import {
  Canvas,
  RoundedRect,
  Text,
  useFont,
} from '@shopify/react-native-skia';
import { useUnistyles } from 'react-native-unistyles';
import {
  useSharedValue,
  useDerivedValue,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import type { BarDataPoint } from '../core/chartTypes';

const PADDING = { top: 12, right: 12, bottom: 28, left: 12 };
const BAR_RADIUS = 4;
const BAR_GAP_RATIO = 0.3;

export interface BarChartProps {
  data: BarDataPoint[];
  height?: number;
  defaultColor?: string;
}

interface BarGeometry {
  x: number;
  baseY: number;
  barWidth: number;
  barHeight: number;
  label: string;
  value: number;
  color: string;
  labelX: number;
}

// ── Animated single bar (hooks called at top level of this component) ──
interface AnimatedBarProps {
  bar: BarGeometry;
  progress: SharedValue<number>;
  valueFont: ReturnType<typeof useFont>;
  labelFont: ReturnType<typeof useFont>;
  valueLabelColor: string;
  categoryLabelColor: string;
  chartHeight: number;
}

const AnimatedBar = memo(function AnimatedBar({
  bar,
  progress,
  valueFont,
  labelFont,
  valueLabelColor,
  categoryLabelColor,
  chartHeight,
}: AnimatedBarProps) {
  const animatedY = useDerivedValue(() => {
    'worklet';
    return bar.baseY - bar.barHeight * progress.value;
  }, [bar.baseY, bar.barHeight, progress]);

  const animatedH = useDerivedValue(() => {
    'worklet';
    return bar.barHeight * progress.value;
  }, [bar.barHeight, progress]);

  const valueY = useDerivedValue(() => {
    'worklet';
    return bar.baseY - bar.barHeight * progress.value - 4;
  }, [bar.baseY, bar.barHeight, progress]);

  if (!valueFont || !labelFont) return null;

  const valueText = bar.value >= 1000 ? `${(bar.value / 1000).toFixed(1)}K` : bar.value.toFixed(0);
  const labelWidth = labelFont.measureText(bar.label).width;

  return (
    <>
      <RoundedRect
        x={bar.x}
        y={animatedY}
        width={bar.barWidth}
        height={animatedH}
        r={BAR_RADIUS}
        color={bar.color}
      />
      <Text
        x={bar.labelX - 12}
        y={valueY}
        text={valueText}
        font={valueFont}
        color={valueLabelColor}
      />
      <Text
        x={bar.labelX - labelWidth / 2}
        y={chartHeight - 4}
        text={bar.label}
        font={labelFont}
        color={categoryLabelColor}
      />
    </>
  );
});

AnimatedBar.displayName = 'AnimatedBar';

// ── Main ──

function BarChartComponent({
  data,
  height = 180,
  defaultColor,
}: BarChartProps): React.JSX.Element | null {
  const { theme } = useUnistyles();
  const [width, setWidth] = useState(0);

  const labelFont = useFont(
    require('@expo-google-fonts/inter/400Regular/Inter_400Regular.ttf'),
    9,
  );
  const valueFont = useFont(
    require('@expo-google-fonts/jetbrains-mono/400Regular/JetBrainsMono_400Regular.ttf'),
    9,
  );

  const onLayout = useCallback((e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width;
    if (w > 0) setWidth(w);
  }, []);

  const progress = useSharedValue(0);

  // Restart animation on mount
  useEffect(() => {
    progress.value = 0;
    progress.value = withTiming(1, { duration: 500, easing: Easing.out(Easing.cubic) });
  }, [progress]);

  const barColor = defaultColor ?? theme.colors.accent;

  const bars: BarGeometry[] = useMemo(() => {
    if (data.length === 0 || width <= 0) return [];

    const plotW = width - PADDING.left - PADDING.right;
    const plotH = height - PADDING.top - PADDING.bottom;
    const maxValue = Math.max(...data.map((d) => Math.abs(d.value)), 1);
    const slotWidth = plotW / data.length;
    const barWidth = slotWidth * (1 - BAR_GAP_RATIO);
    const gapWidth = slotWidth * BAR_GAP_RATIO;

    return data.map((d, i) => ({
      x: PADDING.left + i * slotWidth + gapWidth / 2,
      baseY: PADDING.top + plotH,
      barWidth,
      barHeight: (Math.abs(d.value) / maxValue) * plotH,
      label: d.label,
      value: d.value,
      color: d.color ?? barColor,
      labelX: PADDING.left + i * slotWidth + gapWidth / 2 + barWidth / 2,
    }));
  }, [data, width, height, barColor]);

  if (data.length === 0 || !labelFont || !valueFont) return null;

  return (
    <View onLayout={onLayout} style={{ height }}>
      {width > 0 && (
        <Canvas style={{ width, height }}>
          {bars.map((bar) => (
            <AnimatedBar
              key={bar.label}
              bar={bar}
              progress={progress}
              valueFont={valueFont}
              labelFont={labelFont}
              valueLabelColor={theme.colors.secondaryLabel}
              categoryLabelColor={theme.colors.tertiaryLabel}
              chartHeight={height}
            />
          ))}
        </Canvas>
      )}
    </View>
  );
}

BarChartComponent.displayName = 'BarChart';

export const BarChart = memo(BarChartComponent);
