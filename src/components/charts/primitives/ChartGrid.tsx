// src/components/charts/primitives/ChartGrid.tsx
// Horizontal grid lines + right-edge price labels.

import React, { memo, useMemo } from 'react';
import { Line, Text, useFont, vec } from '@shopify/react-native-skia';
import type { ChartPadding } from '../core/chartTypes';

interface ChartGridProps {
  width: number;
  height: number;
  padding: ChartPadding;
  yScale: (value: number) => number;
  yDomain: [number, number];
  tickCount?: number;
  gridColor: string;
  labelColor: string;
  /** Format a Y-axis value into a display string */
  formatValue?: (value: number) => string;
}

const defaultFormat = (v: number): string => {
  if (Math.abs(v) >= 1000) return v.toFixed(0);
  if (Math.abs(v) >= 1) return v.toFixed(2);
  return v.toFixed(4);
};

function ChartGridComponent({
  width,
  height: _height,
  padding,
  yScale,
  yDomain,
  tickCount = 5,
  gridColor,
  labelColor,
  formatValue = defaultFormat,
}: ChartGridProps): React.JSX.Element | null {
  const font = useFont(require('@expo-google-fonts/inter/500Medium/Inter_500Medium.ttf'), 10);

  const ticks = useMemo(() => {
    const [yMin, yMax] = yDomain;
    const step = (yMax - yMin) / (tickCount - 1);
    return Array.from({ length: tickCount }, (_, i) => yMin + step * i);
  }, [yDomain, tickCount]);

  if (!font) return null;

  return (
    <>
      {ticks.map((value) => {
        const y = yScale(value);
        const label = formatValue(value);
        return (
          <React.Fragment key={value}>
            {/* Horizontal grid line */}
            <Line
              p1={vec(padding.left, y)}
              p2={vec(width - padding.right, y)}
              color={gridColor}
              strokeWidth={0.5}
            />
            {/* Right-edge label */}
            <Text
              x={width - padding.right + 6}
              y={y + 3}
              text={label}
              font={font}
              color={labelColor}
            />
          </React.Fragment>
        );
      })}
    </>
  );
}

ChartGridComponent.displayName = 'ChartGrid';

export const ChartGrid = memo(ChartGridComponent);
