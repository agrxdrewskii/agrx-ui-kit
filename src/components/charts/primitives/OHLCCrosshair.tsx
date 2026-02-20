// src/components/charts/primitives/OHLCCrosshair.tsx
// Crosshair variant for candlestick charts — shows O/H/L/C/V in tooltip.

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
import { useDerivedValue } from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import type { OHLCVPoint, ChartPadding } from '../core/chartTypes';

interface OHLCCrosshairProps {
  cx: SharedValue<number>;
  cy: SharedValue<number>;
  dataIndex: SharedValue<number>;
  isActive: SharedValue<boolean>;
  data: OHLCVPoint[];
  padding: ChartPadding;
  chartHeight: number;
  lineColor: string;
  dotColor: string;
  tooltipBg: string;
  tooltipTextColor: string;
  gainColor: string;
  lossColor: string;
}

const TOOLTIP_W = 140;
const TOOLTIP_H = 62;

function OHLCCrosshairComponent({
  cx,
  cy,
  dataIndex,
  isActive,
  data,
  padding,
  chartHeight,
  lineColor,
  dotColor,
  tooltipBg,
  tooltipTextColor,
  gainColor,
  lossColor,
}: OHLCCrosshairProps): React.JSX.Element | null {
  const monoFont = useFont(
    require('@expo-google-fonts/jetbrains-mono/400Regular/JetBrainsMono_400Regular.ttf'),
    9,
  );
  const labelFont = useFont(
    require('@expo-google-fonts/inter/400Regular/Inter_400Regular.ttf'),
    8,
  );

  const lineY1 = padding.top;
  const lineY2 = chartHeight - padding.bottom;

  const opacity = useDerivedValue(() => {
    'worklet';
    return isActive.value ? 1 : 0;
  }, [isActive]);

  const linePath = useDerivedValue(() => {
    'worklet';
    const p = Skia.Path.Make();
    p.moveTo(cx.value, lineY1);
    p.lineTo(cx.value, lineY2);
    return p;
  }, [cx, lineY1, lineY2]);

  const tooltipX = useDerivedValue(() => {
    'worklet';
    return Math.max(padding.left, cx.value - TOOLTIP_W / 2);
  }, [cx, padding.left]);

  const tooltipY = Math.max(0, padding.top - TOOLTIP_H - 4);

  const textX = useDerivedValue(() => {
    'worklet';
    return tooltipX.value + 6;
  }, [tooltipX]);

  // OHLCV text lines
  const ohlcLine1 = useDerivedValue(() => {
    'worklet';
    if (!isActive.value) return '';
    const d = data[dataIndex.value];
    if (!d) return '';
    return `O ${d.open.toFixed(2)}  H ${d.high.toFixed(2)}`;
  }, [isActive, dataIndex, data]);

  const ohlcLine2 = useDerivedValue(() => {
    'worklet';
    if (!isActive.value) return '';
    const d = data[dataIndex.value];
    if (!d) return '';
    return `L ${d.low.toFixed(2)}  C ${d.close.toFixed(2)}`;
  }, [isActive, dataIndex, data]);

  const volumeText = useDerivedValue(() => {
    'worklet';
    if (!isActive.value) return '';
    const d = data[dataIndex.value];
    if (!d) return '';
    const v = d.volume;
    if (v >= 1_000_000) return `Vol ${(v / 1_000_000).toFixed(1)}M`;
    if (v >= 1_000) return `Vol ${(v / 1_000).toFixed(1)}K`;
    return `Vol ${v}`;
  }, [isActive, dataIndex, data]);

  const dateText = useDerivedValue(() => {
    'worklet';
    if (!isActive.value) return '';
    const d = data[dataIndex.value];
    if (!d) return '';
    const dt = new Date(d.timestamp);
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    return `${months[dt.getMonth()] ?? ''} ${dt.getDate()}, ${dt.getFullYear()}`;
  }, [isActive, dataIndex, data]);

  // Dynamic color based on candle direction
  const candleColor = useDerivedValue(() => {
    'worklet';
    if (!isActive.value) return tooltipTextColor;
    const d = data[dataIndex.value];
    if (!d) return tooltipTextColor;
    return d.close >= d.open ? gainColor : lossColor;
  }, [isActive, dataIndex, data, gainColor, lossColor, tooltipTextColor]);

  if (!monoFont || !labelFont) return null;

  return (
    <Group opacity={opacity}>
      <Path
        path={linePath}
        color={lineColor}
        style="stroke"
        strokeWidth={0.5}
      />

      <Circle cx={cx} cy={cy} r={5} color={dotColor} />
      <Circle cx={cx} cy={cy} r={3} color={tooltipBg} />

      <RoundedRect
        x={tooltipX}
        y={tooltipY}
        width={TOOLTIP_W}
        height={TOOLTIP_H}
        r={6}
        color={tooltipBg}
      />

      {/* OHLC line 1 */}
      <Text
        x={textX}
        y={tooltipY + 12}
        text={ohlcLine1}
        font={monoFont}
        color={candleColor}
      />

      {/* OHLC line 2 */}
      <Text
        x={textX}
        y={tooltipY + 24}
        text={ohlcLine2}
        font={monoFont}
        color={candleColor}
      />

      {/* Volume */}
      <Text
        x={textX}
        y={tooltipY + 38}
        text={volumeText}
        font={monoFont}
        color={tooltipTextColor}
      />

      {/* Date */}
      <Text
        x={textX}
        y={tooltipY + 52}
        text={dateText}
        font={labelFont}
        color={lineColor}
      />
    </Group>
  );
}

OHLCCrosshairComponent.displayName = 'OHLCCrosshair';

export const OHLCCrosshair = memo(OHLCCrosshairComponent);
