// src/components/composites/InteractiveChart.tsx
// Tier 1 Composite — Touch-optimized interactive chart with line/candlestick modes,
// gradient area fill, grid lines, and price labels

import React, { memo, useId, useMemo } from 'react';
import { View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import Svg, {
  Line,
  Polyline,
  Circle,
  Defs,
  LinearGradient,
  Stop,
  Polygon,
  Rect,
} from 'react-native-svg';
import { Text } from '../primitives';

export type ChartType = 'line' | 'candlestick';

export interface ChartDataPoint {
  timestamp: number;
  price: number;
  open?: number;
  high?: number;
  low?: number;
  close?: number;
  volume?: number;
}

export interface InteractiveChartProps {
  data: ChartDataPoint[];
  type?: ChartType;
  height?: number;
  showGrid?: boolean;
  color?: string;
}

function InteractiveChartComponent({
  data,
  type = 'line',
  height = 240,
  showGrid = true,
  color,
}: InteractiveChartProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const gradientId = useId();
  const lineColor = color ?? theme.colors.accent;

  const { points, areaPoints, gridLines, candleData } = useMemo(() => {
    if (data.length === 0) {
      return { points: '', areaPoints: '', gridLines: [], candleData: [] };
    }

    const prices = data.map((d) => d.price);
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);
    const priceRange = maxPrice - minPrice || 1;
    const padding = priceRange * 0.05;
    const adjMin = minPrice - padding;
    const adjMax = maxPrice + padding;
    const adjRange = adjMax - adjMin;

    // Line chart points
    const linePoints = data.map((point, index) => {
      const x = (index / Math.max(data.length - 1, 1)) * 100;
      const y = 100 - ((point.price - adjMin) / adjRange) * 100;
      return { x, y };
    });

    const points = linePoints.map((p) => `${p.x},${p.y}`).join(' ');

    // Area fill polygon (line + bottom edge)
    const areaPoints = [
      ...linePoints.map((p) => `${p.x},${p.y}`),
      `100,100`,
      `0,100`,
    ].join(' ');

    // Grid lines
    const gridLines = [0, 25, 50, 75, 100].map((percent) => {
      const price = adjMin + (adjRange * (100 - percent)) / 100;
      return { percent, price };
    });

    // Candlestick data
    const candleData = data.map((point, index) => {
      const x = (index / Math.max(data.length - 1, 1)) * 100;
      const open = point.open ?? (index > 0 ? data[index - 1]!.price : point.price);
      const close = point.close ?? point.price;
      const high = point.high ?? Math.max(open, close);
      const low = point.low ?? Math.min(open, close);

      return {
        key: `${point.timestamp}`,
        x,
        openY: 100 - ((open - adjMin) / adjRange) * 100,
        closeY: 100 - ((close - adjMin) / adjRange) * 100,
        highY: 100 - ((high - adjMin) / adjRange) * 100,
        lowY: 100 - ((low - adjMin) / adjRange) * 100,
        isPositive: close >= open,
      };
    });

    return { points, areaPoints, gridLines, candleData };
  }, [data]);

  if (data.length === 0) {
    return (
      <View
        style={[styles.container, { height }]}
        accessibilityLabel="Chart with no data available"
        accessibilityRole="image"
      >
        <View style={styles.emptyContainer}>
          <Text variant="body" style={styles.emptyText}>
            No data available
          </Text>
        </View>
      </View>
    );
  }

  const candleWidth = Math.max(0.8, Math.min(3, 80 / data.length));

  return (
    <View
      style={[styles.container, { height }]}
      accessibilityLabel={`${type === 'line' ? 'Line' : 'Candlestick'} chart with ${data.length} data points`}
      accessibilityRole="image"
    >
      <Svg
        height="100%"
        width="100%"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <Defs>
          <LinearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor={lineColor} stopOpacity="0.3" />
            <Stop offset="100%" stopColor={lineColor} stopOpacity="0.0" />
          </LinearGradient>
        </Defs>

        {/* Grid lines */}
        {showGrid &&
          gridLines.map((line) => (
            <Line
              key={`grid-${line.percent}`}
              x1="0"
              y1={line.percent.toString()}
              x2="100"
              y2={line.percent.toString()}
              stroke={theme.colors.separator}
              strokeWidth="0.3"
              strokeDasharray="1,1"
            />
          ))}

        {type === 'line' && (
          <>
            {/* Gradient area fill */}
            <Polygon points={areaPoints} fill={`url(#${gradientId})`} />

            {/* Main line */}
            <Polyline
              points={points}
              fill="none"
              stroke={lineColor}
              strokeWidth="1.2"
              strokeLinejoin="round"
              strokeLinecap="round"
            />

            {/* Current price dot */}
            {data.length > 0 && (
              <Circle
                cx={(
                  ((data.length - 1) / Math.max(data.length - 1, 1)) *
                  100
                ).toString()}
                cy={points.split(' ').pop()?.split(',')[1] ?? '50'}
                r="2"
                fill={lineColor}
              />
            )}
          </>
        )}

        {type === 'candlestick' &&
          candleData.map((candle) => {
            const bodyTop = Math.min(candle.openY, candle.closeY);
            const bodyBottom = Math.max(candle.openY, candle.closeY);
            const bodyHeight = Math.max(bodyBottom - bodyTop, 0.5);
            const candleColor = candle.isPositive
              ? theme.colors.gain
              : theme.colors.loss;

            return (
              <React.Fragment key={candle.key}>
                {/* Wick */}
                <Line
                  x1={candle.x.toString()}
                  y1={candle.highY.toString()}
                  x2={candle.x.toString()}
                  y2={candle.lowY.toString()}
                  stroke={candleColor}
                  strokeWidth="0.3"
                />
                {/* Body */}
                <Rect
                  x={(candle.x - candleWidth / 2).toString()}
                  y={bodyTop.toString()}
                  width={candleWidth.toString()}
                  height={bodyHeight.toString()}
                  fill={candleColor}
                  rx="0.2"
                />
              </React.Fragment>
            );
          })}
      </Svg>

      {/* Price labels on the right */}
      {showGrid && (
        <View style={styles.priceLabels}>
          {gridLines.map((line) => (
            <Text
              key={`label-${line.percent}`}
              variant="caption2"
              style={styles.priceLabel}
            >
              {line.price.toFixed(2)}
            </Text>
          ))}
        </View>
      )}
    </View>
  );
}

InteractiveChartComponent.displayName = 'InteractiveChart';

export const InteractiveChart = memo(InteractiveChartComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    backgroundColor: theme.colors.secondaryBackground,
    borderRadius: theme.radii.lg,
    overflow: 'hidden',
    position: 'relative',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    color: theme.colors.tertiaryLabel,
    textAlign: 'center',
  },
  priceLabels: {
    position: 'absolute',
    right: theme.spacing.p2,
    top: theme.spacing.p2,
    bottom: theme.spacing.p2,
    justifyContent: 'space-between',
  },
  priceLabel: {
    color: theme.colors.tertiaryLabel,
  },
}));
