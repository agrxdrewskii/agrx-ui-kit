// src/components/charts/composites/LineChart.tsx
// Full interactive line chart with gradient area fill, crosshair scrub,
// grid lines, axis labels, and gain/loss dynamic coloring.

import React, { memo, useMemo, useState } from 'react';
import { View } from 'react-native';
import { useUnistyles } from 'react-native-unistyles';
import { useChartColors } from '../core/useChartColors';
import type { TimeSeriesPoint, ChartPadding, IndicatorData } from '../core/chartTypes';
import { DEFAULT_CHART_PADDING } from '../core/chartTypes';
import { ChartCanvas } from '../core/ChartCanvas';
import { useChartScales } from '../core/useChartScales';
import { usePathBuilder } from '../core/usePathBuilder';
import { useChartGesture } from '../core/useChartGesture';
import { useCrosshair, precomputePositions } from '../core/useCrosshair';
import { calculateAllIndicators } from '../core/indicators';
import type { IndicatorConfig } from '../core/indicators';
import { ChartPath } from '../primitives/ChartPath';
import { ChartGrid } from '../primitives/ChartGrid';
import { ChartAxis } from '../primitives/ChartAxis';
import { ChartCrosshair } from '../primitives/ChartCrosshair';
import { IndicatorOverlay } from './IndicatorOverlay';

export interface LineChartProps {
  data: TimeSeriesPoint[];
  height: number;
  showGrid?: boolean;
  showAxis?: boolean;
  showCrosshair?: boolean;
  /** Override line color (default: auto gain/loss) */
  lineColor?: string;
  /** Override gradient fill colors */
  fillGradient?: { top: string; bottom: string };
  /** Custom padding (default: DEFAULT_CHART_PADDING) */
  padding?: ChartPadding;
  /** Indicator configurations to calculate and render */
  indicators?: IndicatorConfig[];
}

function LineChartComponent({
  data,
  height,
  showGrid = true,
  showAxis = true,
  showCrosshair = true,
  lineColor: lineColorOverride,
  fillGradient: fillGradientOverride,
  padding = DEFAULT_CHART_PADDING,
  indicators = [],
}: LineChartProps): React.JSX.Element | null {
  const { theme } = useUnistyles();
  const chartColors = useChartColors();

  // Gain/loss/neutral dynamic coloring
  const trend = useMemo((): 'gain' | 'loss' | 'neutral' => {
    if (data.length < 2) return 'neutral';
    const first = data[0]!;
    const last = data[data.length - 1]!;
    if (last.value > first.value) return 'gain';
    if (last.value < first.value) return 'loss';
    return 'neutral';
  }, [data]);

  const dynamicColor =
    trend === 'gain' ? chartColors.gain : trend === 'loss' ? chartColors.loss : chartColors.neutral;
  const lineColor = lineColorOverride ?? dynamicColor;
  const fillGradient = fillGradientOverride ?? {
    top:
      trend === 'gain'
        ? chartColors.gainFill
        : trend === 'loss'
          ? chartColors.lossFill
          : 'transparent',
    bottom: 'transparent',
  };

  // Gesture
  const { fingerX, fingerY: _fingerY, isActive, gesture } = useChartGesture();

  // We need width from the canvas — use a simple inline approach
  // ChartCanvas handles onLayout, but we need width for scales.
  // Use a two-pass render: first render gets width, second renders chart.
  const [canvasWidth, setCanvasWidth] = useState(0);

  const scales = useChartScales({
    data,
    width: canvasWidth,
    height,
    padding,
  });

  const paths = usePathBuilder({
    data,
    scales,
    padding,
    height,
  });

  // Pre-compute pixel positions for crosshair (JS thread)
  const { xPositions, yPositions } = useMemo(() => {
    if (!scales) return { xPositions: [] as number[], yPositions: [] as number[] };
    return precomputePositions(data, scales.xScale, scales.yScale);
  }, [data, scales]);

  const crosshair = useCrosshair({
    data,
    fingerX,
    isActive,
    xPositions,
    yPositions,
    padding,
    plotWidth: scales?.plotWidth ?? 0,
  });

  // Y domain for grid
  const yDomain = useMemo((): [number, number] => {
    if (data.length === 0) return [0, 1];
    const values = data.map((d) => d.value);
    const min = Math.min(...values);
    const max = Math.max(...values);
    const range = max - min || 1;
    return [min - range * 0.05, max + range * 0.05];
  }, [data]);

  // X domain for axis
  const xDomain = useMemo((): [number, number] => {
    if (data.length === 0) return [Date.now() - 86400000, Date.now()];
    const first = data[0]!.timestamp;
    const last = data[data.length - 1]!.timestamp;
    return [first, last];
  }, [data]);

  // Calculate indicators
  const indicatorData = useMemo((): IndicatorData => {
    if (indicators.length === 0 || !scales) {
      return {};
    }
    const values = data.map((d) => d.value);
    return calculateAllIndicators(values, indicators);
  }, [data, indicators, scales]);

  if (data.length < 2) return null;

  return (
    <View
      onLayout={(e) => {
        const w = e.nativeEvent.layout.width;
        if (w > 0) setCanvasWidth(w);
      }}
      style={{ height }}
    >
      {canvasWidth > 0 && (
        <ChartCanvas height={height} gesture={showCrosshair ? gesture : undefined}>
          {/* Grid lines + price labels */}
          {showGrid && scales && (
            <ChartGrid
              width={canvasWidth}
              height={height}
              padding={padding}
              yScale={scales.yScale}
              yDomain={yDomain}
              gridColor={chartColors.grid}
              labelColor={theme.colors.tertiaryLabel}
            />
          )}

          {/* X-axis date labels */}
          {showAxis && scales && (
            <ChartAxis
              width={canvasWidth}
              height={height}
              padding={padding}
              xScale={scales.xScale}
              xDomain={xDomain}
              labelColor={theme.colors.tertiaryLabel}
            />
          )}

          {/* Line + area fill */}
          {paths && (
            <ChartPath
              linePath={paths.linePath}
              areaPath={paths.areaPath}
              strokeColor={lineColor}
              fillGradient={fillGradient}
              height={height}
              showGlow
            />
          )}

          {/* Indicator overlays */}
          {scales && indicatorData && (
            <IndicatorOverlay
              data={data.map((d) => d.value)}
              timestamps={data.map((d) => d.timestamp)}
              xScale={scales.xScale}
              yScale={scales.yScale}
              plotWidth={scales.plotWidth}
              height={height}
              indicators={indicatorData}
              padding={padding}
            />
          )}

          {/* Crosshair */}
          {showCrosshair && (
            <ChartCrosshair
              cx={crosshair.cx}
              cy={crosshair.cy}
              dataIndex={crosshair.dataIndex}
              isActive={isActive}
              data={data}
              padding={padding}
              chartHeight={height}
              chartWidth={canvasWidth}
              lineColor={theme.colors.secondaryLabel}
              dotColor={lineColor}
              tooltipBg={theme.colors.floatingBackground}
              tooltipTextColor={theme.colors.label}
            />
          )}
        </ChartCanvas>
      )}
    </View>
  );
}

LineChartComponent.displayName = 'LineChart';

export const LineChart = memo(LineChartComponent);
