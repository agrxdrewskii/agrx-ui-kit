// src/components/charts/primitives/CandlestickGroup.tsx
// Renders OHLCV data as candlestick bodies (Rect) + wicks (Line).
// Gain candle: hollow (stroke only, gainColor). Loss candle: filled (lossColor).

import React, { memo, useMemo } from 'react';
import { RoundedRect, Line, vec } from '@shopify/react-native-skia';
import type { OHLCVPoint } from '../core/chartTypes';

export interface CandlestickGroupProps {
  data: OHLCVPoint[];
  xScale: (timestamp: number) => number;
  yScale: (value: number) => number;
  plotWidth: number;
  gainColor: string;
  lossColor: string;
  wickGainColor?: string;
  wickLossColor?: string;
}

interface CandleGeometry {
  x: number;
  bodyTop: number;
  bodyBottom: number;
  wickTop: number;
  wickBottom: number;
  width: number;
  isGain: boolean;
}

function CandlestickGroupComponent({
  data,
  xScale,
  yScale,
  plotWidth,
  gainColor,
  lossColor,
  wickGainColor,
  wickLossColor,
}: CandlestickGroupProps): React.JSX.Element {
  const candles = useMemo((): CandleGeometry[] => {
    if (data.length === 0) return [];

    const candleWidth = Math.max(1, (plotWidth / data.length) * 0.6);

    return data.map((d) => {
      const x = xScale(d.timestamp);
      const isGain = d.close >= d.open;
      const bodyTop = yScale(isGain ? d.close : d.open);
      const bodyBottom = yScale(isGain ? d.open : d.close);
      const wickTop = yScale(d.high);
      const wickBottom = yScale(d.low);

      return {
        x,
        bodyTop,
        bodyBottom,
        wickTop,
        wickBottom,
        width: candleWidth,
        isGain,
      };
    });
  }, [data, xScale, yScale, plotWidth]);

  return (
    <>
      {candles.map((c, i) => {
        const color = c.isGain ? gainColor : lossColor;
        const wickColor = c.isGain 
          ? (wickGainColor ?? gainColor) 
          : (wickLossColor ?? lossColor);
        const bodyHeight = Math.max(1, c.bodyBottom - c.bodyTop);
        const halfW = c.width / 2;

        return (
          <React.Fragment key={data[i]?.timestamp ?? i}>
            {/* Wick (high to low) */}
            <Line
              p1={vec(c.x, c.wickTop)}
              p2={vec(c.x, c.wickBottom)}
              color={wickColor}
              strokeWidth={1}
            />

            {/* Body — rounded corners for premium feel */}
            {c.isGain ? (
              // Gain: hollow (stroke outline)
              <RoundedRect
                x={c.x - halfW}
                y={c.bodyTop}
                width={c.width}
                height={bodyHeight}
                r={1}
                color={color}
                style="stroke"
                strokeWidth={1}
              />
            ) : (
              // Loss: filled
              <RoundedRect
                x={c.x - halfW}
                y={c.bodyTop}
                width={c.width}
                height={bodyHeight}
                r={1}
                color={color}
                style="fill"
              />
            )}
          </React.Fragment>
        );
      })}
    </>
  );
}

CandlestickGroupComponent.displayName = 'CandlestickGroup';

export const CandlestickGroup = memo(CandlestickGroupComponent);
