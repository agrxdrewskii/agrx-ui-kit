// src/components/charts/composites/MACDPane.tsx
// Sub-pane rendering MACD indicator: MACD line, signal line, and histogram bars.

import React, { memo, useMemo, useState } from 'react';
import { View } from 'react-native';
import { Canvas, Path, Line, Rect, Text, useFont, vec, Skia } from '@shopify/react-native-skia';
import { scaleLinear, scaleTime } from 'd3-scale';
import { useChartColors } from '../core/useChartColors';
import type { ChartPadding } from '../core/chartTypes';
import { DEFAULT_CHART_PADDING } from '../core/chartTypes';
import type { MACDResult } from '../core/indicators';

export interface MACDPaneProps {
  /** MACD calculation results */
  macdData: MACDResult[];
  /** Source data timestamps, aligned to the END of the array */
  timestamps: number[];
  /** Pane height in pixels */
  height?: number;
  /** Padding insets */
  padding?: ChartPadding;
  /** MACD line color */
  macdColor?: string;
  /** Signal line color */
  signalColor?: string;
  /** Gain color for positive histogram bars */
  gainColor?: string;
  /** Loss color for negative histogram bars */
  lossColor?: string;
  /** Zero line color */
  zeroLineColor?: string;
}

function MACDPaneComponent({
  macdData,
  timestamps,
  height = 80,
  padding = { ...DEFAULT_CHART_PADDING, top: 4, bottom: 4 },
  macdColor: macdColorOverride,
  signalColor: signalColorOverride,
  gainColor: gainColorOverride,
  lossColor: lossColorOverride,
  zeroLineColor: zeroLineOverride,
}: MACDPaneProps): React.JSX.Element | null {
  const chartColors = useChartColors();
  const [width, setWidth] = useState(0);

  const font = useFont(
    require('@expo-google-fonts/inter/500Medium/Inter_500Medium.ttf'),
    8,
  );

  const macdLineColor = macdColorOverride ?? chartColors.indicators.blue;
  const signalLineColor = signalColorOverride ?? chartColors.indicators.orange;
  const histGainColor = gainColorOverride ?? chartColors.gain;
  const histLossColor = lossColorOverride ?? chartColors.loss;
  const zeroColor = zeroLineOverride ?? chartColors.grid;

  // Compute offset: MACD array is shorter than timestamps
  const offset = timestamps.length - macdData.length;

  const scales = useMemo(() => {
    if (width === 0 || macdData.length === 0) return null;

    const macdTimestamps = timestamps.slice(offset);
    const xDomain = [macdTimestamps[0]!, macdTimestamps[macdTimestamps.length - 1]!] as [number, number];

    // Y domain: symmetric around zero for balanced histogram
    let maxAbs = 0;
    for (const d of macdData) {
      const absMax = Math.max(Math.abs(d.macd), Math.abs(d.signal), Math.abs(d.histogram));
      if (absMax > maxAbs) maxAbs = absMax;
    }
    maxAbs = maxAbs * 1.1; // 10% padding

    const xScale = scaleTime().domain(xDomain).range([padding.left, width - padding.right]);
    const yScale = scaleLinear().domain([-maxAbs, maxAbs]).range([height - padding.bottom, padding.top]);

    return { xScale, yScale, macdTimestamps };
  }, [width, macdData, timestamps, offset, padding, height]);

  // Build MACD and signal line paths
  const { macdPath, signalPath } = useMemo(() => {
    if (!scales || macdData.length === 0) return { macdPath: null, signalPath: null };

    const mp = Skia.Path.Make();
    const sp = Skia.Path.Make();
    let mStarted = false;
    let sStarted = false;

    for (let i = 0; i < macdData.length; i++) {
      const d = macdData[i]!;
      const ts = scales.macdTimestamps[i];
      if (ts === undefined) continue;

      const x = scales.xScale(ts);

      // MACD line
      const my = scales.yScale(d.macd);
      if (!mStarted) { mp.moveTo(x, my); mStarted = true; }
      else mp.lineTo(x, my);

      // Signal line
      const sy = scales.yScale(d.signal);
      if (!sStarted) { sp.moveTo(x, sy); sStarted = true; }
      else sp.lineTo(x, sy);
    }

    return { macdPath: mp, signalPath: sp };
  }, [scales, macdData]);

  // Histogram bar geometry
  const histogramBars = useMemo(() => {
    if (!scales || macdData.length === 0) return [];

    const plotWidth = width - padding.left - padding.right;
    const barWidth = Math.max(1, (plotWidth / macdData.length) * 0.6);
    const zeroY = scales.yScale(0);

    return macdData.map((d, i) => {
      const ts = scales.macdTimestamps[i];
      if (ts === undefined) return null;

      const x = scales.xScale(ts) - barWidth / 2;
      const barY = scales.yScale(d.histogram);
      const isPositive = d.histogram >= 0;

      return {
        key: `h-${ts}`,
        x,
        y: isPositive ? barY : zeroY,
        width: barWidth,
        height: Math.abs(barY - zeroY),
        color: isPositive ? histGainColor : histLossColor,
      };
    }).filter(Boolean) as Array<{ key: string; x: number; y: number; width: number; height: number; color: string }>;
  }, [scales, macdData, width, padding, histGainColor, histLossColor]);

  const handleLayout = useMemo(
    () => (e: { nativeEvent: { layout: { width: number } } }) => {
      setWidth(e.nativeEvent.layout.width);
    },
    [],
  );

  if (macdData.length === 0) return null;

  return (
    <View
      onLayout={handleLayout}
      style={{ height }}
      accessibilityLabel="MACD indicator pane"
      accessibilityRole="image"
    >
      {width > 0 && scales && (
        <Canvas style={{ flex: 1 }}>
          {/* Histogram bars */}
          {histogramBars.map((bar) => (
            <Rect
              key={bar.key}
              x={bar.x}
              y={bar.y}
              width={bar.width}
              height={Math.max(0.5, bar.height)}
              color={bar.color}
              opacity={0.6}
            />
          ))}

          {/* Zero line */}
          <Line
            p1={vec(padding.left, scales.yScale(0))}
            p2={vec(width - padding.right, scales.yScale(0))}
            color={zeroColor}
            strokeWidth={0.5}
          />

          {/* MACD line */}
          {macdPath && (
            <Path
              path={macdPath}
              style="stroke"
              strokeWidth={1.5}
              strokeCap="round"
              strokeJoin="round"
              color={macdLineColor}
            />
          )}

          {/* Signal line */}
          {signalPath && (
            <Path
              path={signalPath}
              style="stroke"
              strokeWidth={1}
              strokeCap="round"
              strokeJoin="round"
              color={signalLineColor}
            />
          )}

          {/* Zero label */}
          {font && (
            <Text
              x={width - padding.right + 4}
              y={scales.yScale(0) + 3}
              text="0"
              font={font}
              color={zeroColor}
            />
          )}
        </Canvas>
      )}
    </View>
  );
}

MACDPaneComponent.displayName = 'MACDPane';

export const MACDPane = memo(MACDPaneComponent);
