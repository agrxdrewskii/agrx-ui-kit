// src/components/charts/primitives/VolumeBarGroup.tsx
// Renders volume bars below the candlestick chart area.
// Bar color matches candle direction (gain/loss).

import React, { memo, useMemo } from 'react';
import { Rect } from '@shopify/react-native-skia';
import { scaleLinear } from 'd3-scale';
import type { OHLCVPoint } from '../core/chartTypes';

export interface VolumeBarGroupProps {
  data: OHLCVPoint[];
  xScale: (timestamp: number) => number;
  /** Top Y coordinate of the volume area */
  areaTop: number;
  /** Bottom Y coordinate of the volume area */
  areaBottom: number;
  plotWidth: number;
  gainColor: string;
  lossColor: string;
  volumeGainColor?: string;
  volumeLossColor?: string;
  /** Opacity for volume bars (default 0.5) */
  opacity?: number;
}

function VolumeBarGroupComponent({
  data,
  xScale,
  areaTop,
  areaBottom,
  plotWidth,
  gainColor,
  lossColor,
  volumeGainColor,
  volumeLossColor,
  opacity = 0.5,
}: VolumeBarGroupProps): React.JSX.Element {
  const bars = useMemo(() => {
    if (data.length === 0) return [];

    const maxVolume = Math.max(...data.map((d) => d.volume));
    if (maxVolume === 0) return [];

    const volumeHeight = areaBottom - areaTop;
    const barWidth = Math.max(1, (plotWidth / data.length) * 0.65);

    const vScale = scaleLinear()
      .domain([0, maxVolume])
      .range([0, volumeHeight]);

    return data.map((d) => {
      const x = xScale(d.timestamp);
      const h = vScale(d.volume) as number;
      const isGain = d.close >= d.open;

      // Use dedicated volume colors (already include opacity), fallback to candle colors
      const barColor = isGain 
        ? (volumeGainColor ?? gainColor)
        : (volumeLossColor ?? lossColor);

      return {
        x: x - barWidth / 2,
        y: areaBottom - h,
        width: barWidth,
        height: Math.max(1, h),
        color: barColor,
        key: d.timestamp,
      };
    });
  }, [data, xScale, areaTop, areaBottom, plotWidth, gainColor, lossColor, volumeGainColor, volumeLossColor]);

  return (
    <>
      {bars.map((bar) => (
        <Rect
          key={bar.key}
          x={bar.x}
          y={bar.y}
          width={bar.width}
          height={bar.height}
          color={bar.color}
          opacity={opacity}
        />
      ))}
    </>
  );
}

VolumeBarGroupComponent.displayName = 'VolumeBarGroup';

export const VolumeBarGroup = memo(VolumeBarGroupComponent);
