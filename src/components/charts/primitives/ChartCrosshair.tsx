// src/components/charts/primitives/ChartCrosshair.tsx
// Vertical crosshair line + selection dot + price/date tooltip.

import React, { memo } from 'react';
import {
  Group,
  Path,
  Circle,
  RoundedRect,
  Text,
  useFont,
  Skia,
} from '@shopify/react-native-skia';
import type { SharedValue } from 'react-native-reanimated';
import { useDerivedValue, withTiming } from 'react-native-reanimated';
import type { TimeSeriesPoint, ChartPadding } from '../core/chartTypes';

export interface ChartCrosshairProps {
  cx: SharedValue<number>;
  cy: SharedValue<number>;
  dataIndex: SharedValue<number>;
  isActive: SharedValue<boolean>;
  data: TimeSeriesPoint[];
  padding: ChartPadding;
  chartHeight: number;
  chartWidth: number;
  lineColor: string;
  dotColor: string;
  tooltipBg: string;
  tooltipTextColor: string;
  /** Show horizontal line from dot to y-axis with price label (default true) */
  showHLine?: boolean;
  /** Glow color for outer ring on tracking dot */
  glowColor?: string;
}

const TOOLTIP_W = 120;
const TOOLTIP_H = 36;

function ChartCrosshairComponent({
  cx,
  cy,
  dataIndex,
  isActive,
  data,
  padding,
  chartHeight,
  chartWidth,
  lineColor,
  dotColor,
  tooltipBg,
  tooltipTextColor,
  showHLine = true,
  glowColor,
}: ChartCrosshairProps): React.JSX.Element | null {
  // ── All hooks MUST be called unconditionally ──────────────────────────────
  const monoFont = useFont(
    require('@expo-google-fonts/jetbrains-mono/500Medium/JetBrainsMono_500Medium.ttf'),
    11,
  );
  const labelFont = useFont(
    require('@expo-google-fonts/inter/400Regular/Inter_400Regular.ttf'),
    9,
  );

  const lineY1 = padding.top;
  const lineY2 = chartHeight - padding.bottom;

  // Smooth fade: instant on, 150ms fade out
  const opacity = useDerivedValue(() => {
    'worklet';
    return withTiming(isActive.value ? 1 : 0, { duration: isActive.value ? 0 : 150 });
  }, [isActive]);

  const linePath = useDerivedValue(() => {
    'worklet';
    const p = Skia.Path.Make();
    p.moveTo(cx.value, lineY1);
    p.lineTo(cx.value, lineY2);
    return p;
  }, [cx, lineY1, lineY2]);

  // Horizontal line from dot to right edge
  const hLinePath = useDerivedValue(() => {
    'worklet';
    const p = Skia.Path.Make();
    p.moveTo(cx.value, cy.value);
    p.lineTo(chartWidth - padding.right, cy.value);
    return p;
  }, [cx, cy, chartWidth, padding.right]);

  // Y-axis price label position
  const yLabelX = chartWidth - padding.right + 2;
  const Y_LABEL_W = 56;
  const Y_LABEL_H = 16;

  const yLabelY = useDerivedValue(() => {
    'worklet';
    return cy.value - Y_LABEL_H / 2;
  }, [cy]);

  const yLabelPriceText = useDerivedValue(() => {
    'worklet';
    if (!isActive.value) return '';
    const point = data[dataIndex.value];
    if (!point) return '';
    return `€${point.value.toFixed(2)}`;
  }, [isActive, dataIndex, data]);

  const yLabelTextY = useDerivedValue(() => {
    'worklet';
    return yLabelY.value + 11;
  }, [yLabelY]);

  const tooltipX = useDerivedValue(() => {
    'worklet';
    return Math.max(padding.left, cx.value - TOOLTIP_W / 2);
  }, [cx, padding.left]);

  const tooltipY = Math.max(0, padding.top - TOOLTIP_H - 4);

  const textX = useDerivedValue(() => {
    'worklet';
    return tooltipX.value + 8;
  }, [tooltipX]);

  const priceText = useDerivedValue(() => {
    'worklet';
    if (!isActive.value) return '';
    const point = data[dataIndex.value];
    if (!point) return '';
    return `€${point.value.toFixed(2)}`;
  }, [isActive, dataIndex, data]);

  const dateText = useDerivedValue(() => {
    'worklet';
    if (!isActive.value) return '';
    const point = data[dataIndex.value];
    if (!point) return '';
    const d = new Date(point.timestamp);
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    return `${months[d.getMonth()] ?? ''} ${d.getDate()}, ${d.getFullYear()}`;
  }, [isActive, dataIndex, data]);

  // ── Conditional return AFTER all hooks ────────────────────────────────────
  if (!monoFont || !labelFont) return null;

  return (
    <Group opacity={opacity}>
      {/* Vertical line */}
      <Path
        path={linePath}
        color={lineColor}
        style="stroke"
        strokeWidth={0.5}
      />

      {/* Horizontal line from dot to y-axis */}
      {showHLine && (
        <Path
          path={hLinePath}
          color={lineColor}
          style="stroke"
          strokeWidth={0.5}
        />
      )}

      {/* Selection dot — outer glow ring */}
      <Circle cx={cx} cy={cy} r={8} color={glowColor ?? dotColor} opacity={0.2} />
      {/* Selection dot — outer ring */}
      <Circle cx={cx} cy={cy} r={5} color={dotColor} />
      {/* Selection dot — inner fill */}
      <Circle cx={cx} cy={cy} r={3} color={tooltipBg} />

      {/* Y-axis price label badge */}
      {showHLine && monoFont && (
        <>
          <RoundedRect
            x={yLabelX}
            y={yLabelY}
            width={Y_LABEL_W}
            height={Y_LABEL_H}
            r={3}
            color={dotColor}
          />
          <Text
            x={yLabelX + 4}
            y={yLabelTextY}
            text={yLabelPriceText}
            font={monoFont}
            color={tooltipBg}
          />
        </>
      )}

      {/* Tooltip bg */}
      <RoundedRect
        x={tooltipX}
        y={tooltipY}
        width={TOOLTIP_W}
        height={TOOLTIP_H}
        r={6}
        color={tooltipBg}
      />

      {/* Price (mono) */}
      <Text
        x={textX}
        y={tooltipY + 14}
        text={priceText}
        font={monoFont}
        color={tooltipTextColor}
      />

      {/* Date */}
      <Text
        x={textX}
        y={tooltipY + 28}
        text={dateText}
        font={labelFont}
        color={lineColor}
      />
    </Group>
  );
}

ChartCrosshairComponent.displayName = 'ChartCrosshair';

export const ChartCrosshair = memo(ChartCrosshairComponent);
