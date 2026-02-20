// src/components/charts/composites/RSIPane.tsx
// Sub-pane rendering RSI (Relative Strength Index) as a line chart
// with overbought (70) and oversold (30) reference zones.

import React, { memo, useMemo, useState } from 'react';
import { View } from 'react-native';
import { Canvas, Path, Line, Rect, Text, useFont, vec, Skia } from '@shopify/react-native-skia';
import { scaleLinear, scaleTime } from 'd3-scale';
import { useUnistyles } from 'react-native-unistyles';
import { useChartColors } from '../core/useChartColors';
import type { ChartPadding } from '../core/chartTypes';
import { DEFAULT_CHART_PADDING } from '../core/chartTypes';

export interface RSIPaneProps {
  /** RSI values (0-100 range) */
  rsiData: number[];
  /** Source data timestamps, aligned to the END of the array (indicator arrays are shorter) */
  timestamps: number[];
  /** Pane height in pixels */
  height?: number;
  /** Padding insets */
  padding?: ChartPadding;
  /** RSI line color */
  lineColor?: string;
  /** Overbought/oversold zone fill color */
  zoneFillColor?: string;
  /** Reference line color */
  refLineColor?: string;
  /** Label color for 30/70 markers */
  labelColor?: string;
}

const RSI_MIN = 0;
const RSI_MAX = 100;
const OVERBOUGHT = 70;
const OVERSOLD = 30;

function RSIPaneComponent({
  rsiData,
  timestamps,
  height = 80,
  padding = { ...DEFAULT_CHART_PADDING, top: 4, bottom: 4 },
  lineColor: lineColorOverride,
  zoneFillColor: zoneFillOverride,
  refLineColor: refLineOverride,
  labelColor: labelColorOverride,
}: RSIPaneProps): React.JSX.Element | null {
  const { theme } = useUnistyles();
  const chartColors = useChartColors();
  const [width, setWidth] = useState(0);

  const font = useFont(
    require('@expo-google-fonts/inter/500Medium/Inter_500Medium.ttf'),
    8,
  );

  const lineColor = lineColorOverride ?? chartColors.indicators.purple;
  const zoneFillColor = zoneFillOverride ?? theme.colors.purpleTint;
  const refLineColor = refLineOverride ?? chartColors.grid;
  const labelColor = labelColorOverride ?? chartColors.crosshair;

  // Compute offset: RSI array is shorter than timestamps
  const offset = timestamps.length - rsiData.length;

  const scales = useMemo(() => {
    if (width === 0 || rsiData.length === 0) return null;

    const rsiTimestamps = timestamps.slice(offset);
    const xDomain = [rsiTimestamps[0]!, rsiTimestamps[rsiTimestamps.length - 1]!] as [number, number];
    const xScale = scaleTime().domain(xDomain).range([padding.left, width - padding.right]);
    const yScale = scaleLinear().domain([RSI_MIN, RSI_MAX]).range([height - padding.bottom, padding.top]);

    return { xScale, yScale, rsiTimestamps };
  }, [width, rsiData.length, timestamps, offset, padding, height]);

  const rsiPath = useMemo(() => {
    if (!scales || rsiData.length === 0) return null;

    const path = Skia.Path.Make();
    let started = false;

    for (let i = 0; i < rsiData.length; i++) {
      const val = rsiData[i];
      if (val === undefined || val === null) continue;

      const ts = scales.rsiTimestamps[i];
      if (ts === undefined) continue;

      const x = scales.xScale(ts);
      const y = scales.yScale(val);

      if (!started) {
        path.moveTo(x, y);
        started = true;
      } else {
        path.lineTo(x, y);
      }
    }

    return path;
  }, [scales, rsiData]);

  const handleLayout = useMemo(
    () => (e: { nativeEvent: { layout: { width: number } } }) => {
      setWidth(e.nativeEvent.layout.width);
    },
    [],
  );

  if (rsiData.length === 0) return null;

  return (
    <View
      onLayout={handleLayout}
      style={{ height }}
      accessibilityLabel="RSI indicator pane"
      accessibilityRole="image"
    >
      {width > 0 && scales && (
        <Canvas style={{ flex: 1 }}>
          {/* Overbought zone fill (70-100) */}
          <Rect
            x={padding.left}
            y={scales.yScale(RSI_MAX)}
            width={width - padding.left - padding.right}
            height={scales.yScale(OVERBOUGHT) - scales.yScale(RSI_MAX)}
            color={zoneFillColor}
          />

          {/* Oversold zone fill (0-30) */}
          <Rect
            x={padding.left}
            y={scales.yScale(OVERSOLD)}
            width={width - padding.left - padding.right}
            height={scales.yScale(RSI_MIN) - scales.yScale(OVERSOLD)}
            color={zoneFillColor}
          />

          {/* Overbought reference line (70) */}
          <Line
            p1={vec(padding.left, scales.yScale(OVERBOUGHT))}
            p2={vec(width - padding.right, scales.yScale(OVERBOUGHT))}
            color={refLineColor}
            strokeWidth={0.5}
          />

          {/* Oversold reference line (30) */}
          <Line
            p1={vec(padding.left, scales.yScale(OVERSOLD))}
            p2={vec(width - padding.right, scales.yScale(OVERSOLD))}
            color={refLineColor}
            strokeWidth={0.5}
          />

          {/* Center line (50) */}
          <Line
            p1={vec(padding.left, scales.yScale(50))}
            p2={vec(width - padding.right, scales.yScale(50))}
            color={refLineColor}
            strokeWidth={0.3}
          />

          {/* RSI line */}
          {rsiPath && (
            <Path
              path={rsiPath}
              style="stroke"
              strokeWidth={1.5}
              strokeCap="round"
              strokeJoin="round"
              color={lineColor}
            />
          )}

          {/* Labels */}
          {font && (
            <>
              <Text
                x={width - padding.right + 4}
                y={scales.yScale(OVERBOUGHT) + 3}
                text="70"
                font={font}
                color={labelColor}
              />
              <Text
                x={width - padding.right + 4}
                y={scales.yScale(OVERSOLD) + 3}
                text="30"
                font={font}
                color={labelColor}
              />
            </>
          )}
        </Canvas>
      )}
    </View>
  );
}

RSIPaneComponent.displayName = 'RSIPane';

export const RSIPane = memo(RSIPaneComponent);
