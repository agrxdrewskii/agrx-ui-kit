// src/components/charts/primitives/CurrentPriceLine.tsx
// Dashed horizontal line at the current/latest price level with a
// small floating label badge on the right edge of the chart.

import React, { memo, useMemo } from 'react';
import { Line, RoundedRect, Text, useFont, vec } from '@shopify/react-native-skia';
import type { ChartPadding } from '../core/chartTypes';

export interface CurrentPriceLineProps {
  /** Current/latest price value */
  price: number;
  /** Y-scale function to convert price → pixel position */
  yScale: (value: number) => number;
  /** Chart width in pixels */
  width: number;
  /** Chart padding insets */
  padding: ChartPadding;
  /** Line color (typically theme.colors.accent) */
  color: string;
  /** Label background color (typically theme.colors.accent) */
  labelBg: string;
  /** Label text color (typically theme.colors.accentButtonText) */
  labelTextColor: string;
  /** Format the price value for display */
  formatPrice?: (price: number) => string;
}

const defaultFormat = (v: number): string => {
  if (Math.abs(v) >= 1000) return `€${v.toFixed(0)}`;
  if (Math.abs(v) >= 1) return `€${v.toFixed(2)}`;
  return `€${v.toFixed(4)}`;
};

function CurrentPriceLineComponent({
  price,
  yScale,
  width,
  padding,
  color,
  labelBg,
  labelTextColor,
  formatPrice = defaultFormat,
}: CurrentPriceLineProps): React.JSX.Element | null {
  const font = useFont(
    require('@expo-google-fonts/jetbrains-mono/500Medium/JetBrainsMono_500Medium.ttf'),
    9,
  );

  const y = useMemo(() => yScale(price), [yScale, price]);
  const label = useMemo(() => formatPrice(price), [formatPrice, price]);

  if (!font) return null;

  const labelWidth = font.measureText(label).width + 8;
  const labelHeight = 16;
  const labelX = width - padding.right + 2;
  const labelY = y - labelHeight / 2;

  return (
    <>
      {/* Dashed horizontal line */}
      <Line
        p1={vec(padding.left, y)}
        p2={vec(width - padding.right, y)}
        color={color}
        strokeWidth={1}
        style="stroke"
      />

      {/* Price label badge on right edge */}
      <RoundedRect
        x={labelX}
        y={labelY}
        width={labelWidth}
        height={labelHeight}
        r={3}
        color={labelBg}
      />
      <Text
        x={labelX + 4}
        y={labelY + 11}
        text={label}
        font={font}
        color={labelTextColor}
      />
    </>
  );
}

CurrentPriceLineComponent.displayName = 'CurrentPriceLine';

export const CurrentPriceLine = memo(CurrentPriceLineComponent);
