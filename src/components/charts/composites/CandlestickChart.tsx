// src/components/charts/composites/CandlestickChart.tsx
// Full OHLCV candlestick chart with volume bars, grid, axis, and OHLC crosshair.

import React, { memo, useMemo, useState } from 'react';
import { View } from 'react-native';
import { useUnistyles } from 'react-native-unistyles';
import { useChartColors } from '../core/useChartColors';
import type { OHLCVPoint, ChartPadding, IndicatorData } from '../core/chartTypes';
import { DEFAULT_CHART_PADDING } from '../core/chartTypes';
import { ChartCanvas } from '../core/ChartCanvas';
import { useOHLCScales } from '../core/useOHLCScales';
import { useChartGesture } from '../core/useChartGesture';
import { useCrosshair, precomputePositions } from '../core/useCrosshair';
import { calculateAllIndicators } from '../core/indicators';
import type { IndicatorConfig } from '../core/indicators';
import { CandlestickGroup } from '../primitives/CandlestickGroup';
import { VolumeBarGroup } from '../primitives/VolumeBarGroup';
import { ChartGrid } from '../primitives/ChartGrid';
import { ChartAxis } from '../primitives/ChartAxis';
import { OHLCCrosshair } from '../primitives/OHLCCrosshair';
import { IndicatorOverlay } from './IndicatorOverlay';

/** Fraction of total height reserved for volume bars at the bottom */
const VOLUME_HEIGHT_RATIO = 0.25;

export interface CandlestickChartProps {
  data: OHLCVPoint[];
  height: number;
  showVolume?: boolean;
  showGrid?: boolean;
  showAxis?: boolean;
  showCrosshair?: boolean;
  padding?: ChartPadding;
  /** Indicator configurations to calculate and render */
  indicators?: IndicatorConfig[];
}

function CandlestickChartComponent({
  data,
  height,
  showVolume = true,
  showGrid = true,
  showAxis = true,
  showCrosshair = true,
  padding = DEFAULT_CHART_PADDING,
  indicators = [],
}: CandlestickChartProps): React.JSX.Element | null {
  const { theme } = useUnistyles();
  const chartColors = useChartColors();
  const [width, setWidth] = useState(0);

  // Split height between candle area and volume area
  const volumeAreaHeight = showVolume ? height * VOLUME_HEIGHT_RATIO : 0;
  const candleAreaHeight = height - volumeAreaHeight;

  // Padding for candle area only (volume sits below)
  const candlePadding: ChartPadding = {
    ...padding,
    bottom: showVolume ? 4 : padding.bottom, // tiny gap between candles and volume
  };

  const scales = useOHLCScales({
    data,
    width,
    height: candleAreaHeight,
    padding: candlePadding,
  });

  // Gesture
  const { fingerX, isActive, gesture } = useChartGesture();

  // Pre-compute positions for crosshair (using close price for Y)
  const { xPositions, yPositions } = useMemo(() => {
    if (!scales) return { xPositions: [] as number[], yPositions: [] as number[] };
    const asTimeSeries = data.map((d) => ({ timestamp: d.timestamp, value: d.close }));
    return precomputePositions(asTimeSeries, scales.xScale, scales.yScale);
  }, [data, scales]);

  const crosshair = useCrosshair({
    data: data.map((d) => ({ timestamp: d.timestamp, value: d.close })),
    fingerX,
    isActive,
    xPositions,
    yPositions,
    padding: candlePadding,
    plotWidth: scales?.plotWidth ?? 0,
  });

  // Calculate indicators
  const indicatorData = useMemo((): IndicatorData => {
    if (indicators.length === 0 || !scales) {
      return {};
    }
    const closePrices = data.map((d) => d.close);
    return calculateAllIndicators(closePrices, indicators);
  }, [data, indicators, scales]);

  // Y domain for grid
  const yDomain = useMemo((): [number, number] => {
    if (data.length === 0) return [0, 1];
    const lo = Math.min(...data.map((d) => d.low));
    const hi = Math.max(...data.map((d) => d.high));
    const range = hi - lo || 1;
    return [lo - range * 0.05, hi + range * 0.05];
  }, [data]);

  // X domain for axis
  const xDomain = useMemo((): [number, number] => {
    if (data.length === 0) return [Date.now() - 86400000, Date.now()];
    const first = data[0]!.timestamp;
    const last = data[data.length - 1]!.timestamp;
    return [first, last];
  }, [data]);

  if (data.length < 2) return null;

  return (
    <View
      onLayout={(e) => {
        const w = e.nativeEvent.layout.width;
        if (w > 0) setWidth(w);
      }}
      style={{ height }}
    >
      {width > 0 && (
        <ChartCanvas
          height={height}
          gesture={showCrosshair ? gesture : undefined}
        >
          {/* Grid lines */}
          {showGrid && scales && (
            <ChartGrid
              width={width}
              height={candleAreaHeight}
              padding={candlePadding}
              yScale={scales.yScale}
              yDomain={yDomain}
              gridColor={chartColors.grid}
              labelColor={theme.colors.tertiaryLabel}
            />
          )}

          {/* Candlestick bodies + wicks */}
          {scales && (
            <CandlestickGroup
              data={data}
              xScale={scales.xScale}
              yScale={scales.yScale}
              plotWidth={scales.plotWidth}
              gainColor={chartColors.gain}
              lossColor={chartColors.loss}
              wickGainColor={chartColors.wickUp}
              wickLossColor={chartColors.wickDown}
            />
          )}

          {/* Volume bars */}
          {showVolume && scales && (
            <VolumeBarGroup
              data={data}
              xScale={scales.xScale}
              areaTop={candleAreaHeight}
              areaBottom={height - padding.bottom}
              plotWidth={scales.plotWidth}
              gainColor={chartColors.gain}
              lossColor={chartColors.loss}
              volumeGainColor={chartColors.volumeUp}
              volumeLossColor={chartColors.volumeDown}
            />
          )}

          {/* Indicator overlays */}
          {scales && indicatorData && (
            <IndicatorOverlay
              data={data.map((d) => d.close)}
              timestamps={data.map((d) => d.timestamp)}
              xScale={scales.xScale}
              yScale={scales.yScale}
              plotWidth={scales.plotWidth}
              height={candleAreaHeight}
              indicators={indicatorData}
              padding={candlePadding}
            />
          )}

          {/* X-axis labels */}
          {showAxis && scales && (
            <ChartAxis
              width={width}
              height={height}
              padding={padding}
              xScale={scales.xScale}
              xDomain={xDomain}
              labelColor={theme.colors.tertiaryLabel}
            />
          )}

          {/* OHLC crosshair */}
          {showCrosshair && (
            <OHLCCrosshair
              cx={crosshair.cx}
              cy={crosshair.cy}
              dataIndex={crosshair.dataIndex}
              isActive={isActive}
              data={data}
              padding={candlePadding}
              chartHeight={candleAreaHeight}
              lineColor={chartColors.crosshair}
              dotColor={chartColors.gain}
              tooltipBg={theme.colors.floatingBackground}
              tooltipTextColor={theme.colors.label}
              gainColor={chartColors.gain}
              lossColor={chartColors.loss}
            />
          )}
        </ChartCanvas>
      )}
    </View>
  );
}

CandlestickChartComponent.displayName = 'CandlestickChart';

export const CandlestickChart = memo(CandlestickChartComponent);
