// src/components/charts/primitives/ChartAxis.tsx
// X-axis date/time labels at evenly spaced intervals.

import React, { memo, useMemo } from 'react';
import { Text, useFont } from '@shopify/react-native-skia';
import type { ChartPadding } from '../core/chartTypes';

interface ChartAxisProps {
  width: number;
  height: number;
  padding: ChartPadding;
  xScale: (timestamp: number) => number;
  xDomain: [number, number];
  tickCount?: number;
  labelColor: string;
  /** Format a timestamp into a display string */
  formatLabel?: (timestamp: number) => string;
}

const defaultFormat = (ts: number): string => {
  const d = new Date(ts);
  const month = d.toLocaleDateString('en', { month: 'short' });
  const day = d.getDate();
  return `${month} ${day}`;
};

function ChartAxisComponent({
  width: _width,
  height,
  padding,
  xScale,
  xDomain,
  tickCount = 5,
  labelColor,
  formatLabel = defaultFormat,
}: ChartAxisProps): React.JSX.Element | null {
  const font = useFont(require('@expo-google-fonts/inter/400Regular/Inter_400Regular.ttf'), 10);

  const ticks = useMemo(() => {
    const [xMin, xMax] = xDomain;
    const step = (xMax - xMin) / (tickCount - 1);
    return Array.from({ length: tickCount }, (_, i) => xMin + step * i);
  }, [xDomain, tickCount]);

  if (!font) return null;

  const labelY = height - padding.bottom + 16;

  return (
    <>
      {ticks.map((timestamp) => {
        const x = xScale(timestamp);
        const label = formatLabel(timestamp);
        const textWidth = font.measureText(label).width;
        return (
          <Text
            key={timestamp}
            x={x - textWidth / 2}
            y={labelY}
            text={label}
            font={font}
            color={labelColor}
          />
        );
      })}
    </>
  );
}

ChartAxisComponent.displayName = 'ChartAxis';

export const ChartAxis = memo(ChartAxisComponent);
