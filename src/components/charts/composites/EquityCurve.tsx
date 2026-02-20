// src/components/charts/composites/EquityCurve.tsx
// Equity curve with drawdown shading.
// Primary line shows equity over time. Drawdown periods are filled with lossSoft
// between the peak equity watermark and actual equity.

import React, { memo, useMemo, useState, useCallback } from 'react';
import { View, LayoutChangeEvent } from 'react-native';
import { useUnistyles } from 'react-native-unistyles';
import { useChartColors } from '../core/useChartColors';
import type { EquityCurvePoint, ChartPadding, TimeSeriesPoint } from '../core/chartTypes';
import { DEFAULT_CHART_PADDING } from '../core/chartTypes';
import { Skia, Path } from '@shopify/react-native-skia';
import { ChartCanvas } from '../core/ChartCanvas';
import { useChartScales } from '../core/useChartScales';
import { usePathBuilder } from '../core/usePathBuilder';
import { useChartGesture } from '../core/useChartGesture';
import { useCrosshair, precomputePositions } from '../core/useCrosshair';
import { ChartPath } from '../primitives/ChartPath';
import { ChartGrid } from '../primitives/ChartGrid';
import { ChartAxis } from '../primitives/ChartAxis';
import { ChartCrosshair } from '../primitives/ChartCrosshair';

export interface EquityCurveProps {
  data: EquityCurvePoint[];
  height?: number;
  showCrosshair?: boolean;
  padding?: ChartPadding;
}

function EquityCurveComponent({
  data,
  height = 180,
  showCrosshair = true,
  padding = DEFAULT_CHART_PADDING,
}: EquityCurveProps): React.JSX.Element | null {
  const { theme } = useUnistyles();
  const chartColors = useChartColors();
  const [width, setWidth] = useState(0);

  const onLayout = useCallback((e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width;
    if (w > 0) setWidth(w);
  }, []);

  // Convert EquityCurvePoint[] → TimeSeriesPoint[] for the equity line
  const equityData: TimeSeriesPoint[] = useMemo(
    () => data.map((d) => ({ timestamp: d.timestamp, value: d.equity })),
    [data],
  );

  const scales = useChartScales({
    data: equityData,
    width,
    height,
    padding,
  });

  const paths = usePathBuilder({
    data: equityData,
    scales,
    padding,
    height,
  });

  // Build drawdown fill path: area between peak watermark and actual equity
  const drawdownPath = useMemo(() => {
    if (!scales || data.length < 2) return null;

    const path = Skia.Path.Make();
    let peak = data[0]!.equity;

    // Forward pass: line along the peak watermark
    const peakPoints: Array<{ x: number; y: number }> = [];
    const equityPoints: Array<{ x: number; y: number }> = [];

    for (const d of data) {
      if (d.equity > peak) peak = d.equity;
      const x = scales.xScale(d.timestamp);
      peakPoints.push({ x, y: scales.yScale(peak) });
      equityPoints.push({ x, y: scales.yScale(d.equity) });
    }

    if (peakPoints.length === 0) return null;

    // Build closed path: peak line forward → equity line backward
    path.moveTo(peakPoints[0]!.x, peakPoints[0]!.y);
    for (let i = 1; i < peakPoints.length; i++) {
      path.lineTo(peakPoints[i]!.x, peakPoints[i]!.y);
    }
    // Reverse along equity line
    for (let i = equityPoints.length - 1; i >= 0; i--) {
      path.lineTo(equityPoints[i]!.x, equityPoints[i]!.y);
    }
    path.close();

    return path;
  }, [data, scales]);

  // Gesture + crosshair
  const { fingerX, isActive, gesture } = useChartGesture();

  const { xPositions, yPositions } = useMemo(() => {
    if (!scales) return { xPositions: [] as number[], yPositions: [] as number[] };
    return precomputePositions(equityData, scales.xScale, scales.yScale);
  }, [equityData, scales]);

  const crosshair = useCrosshair({
    data: equityData,
    fingerX,
    isActive,
    xPositions,
    yPositions,
    padding,
    plotWidth: scales?.plotWidth ?? 0,
  });

  // Y domain for grid
  const yDomain = useMemo((): [number, number] => {
    if (equityData.length === 0) return [0, 1];
    const values = equityData.map((d) => d.value);
    const min = Math.min(...values);
    const max = Math.max(...values);
    const range = max - min || 1;
    return [min - range * 0.05, max + range * 0.05];
  }, [equityData]);

  const xDomain = useMemo((): [number, number] => {
    if (equityData.length === 0) return [Date.now() - 86400000, Date.now()];
    return [equityData[0]!.timestamp, equityData[equityData.length - 1]!.timestamp];
  }, [equityData]);

  if (data.length < 2) return null;

  return (
    <View onLayout={onLayout} style={{ height }}>
      {width > 0 && (
        <ChartCanvas
          height={height}
          gesture={showCrosshair ? gesture : undefined}
        >
          {/* Grid */}
          {scales && (
            <ChartGrid
              width={width}
              height={height}
              padding={padding}
              yScale={scales.yScale}
              yDomain={yDomain}
              gridColor={chartColors.grid}
              labelColor={theme.colors.tertiaryLabel}
            />
          )}

          {/* Axis */}
          {scales && (
            <ChartAxis
              width={width}
              height={height}
              padding={padding}
              xScale={scales.xScale}
              xDomain={xDomain}
              labelColor={theme.colors.tertiaryLabel}
            />
          )}

          {/* Drawdown fill */}
          {drawdownPath && (
            <Path
              path={drawdownPath}
              color={chartColors.lossFill}
              style="fill"
            />
          )}

          {/* Equity line */}
          {paths && (
            <ChartPath
              linePath={paths.linePath}
              strokeColor={theme.colors.accent}
              height={height}
            />
          )}

          {/* Crosshair */}
          {showCrosshair && (
            <ChartCrosshair
              cx={crosshair.cx}
              cy={crosshair.cy}
              dataIndex={crosshair.dataIndex}
              isActive={isActive}
              data={equityData}
              padding={padding}
              chartHeight={height}
              chartWidth={width}
              lineColor={theme.colors.secondaryLabel}
              dotColor={theme.colors.accent}
              tooltipBg={theme.colors.floatingBackground}
              tooltipTextColor={theme.colors.label}
            />
          )}
        </ChartCanvas>
      )}
    </View>
  );
}

EquityCurveComponent.displayName = 'EquityCurve';

export const EquityCurve = memo(EquityCurveComponent);
