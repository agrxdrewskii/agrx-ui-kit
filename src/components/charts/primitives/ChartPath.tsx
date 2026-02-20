// src/components/charts/primitives/ChartPath.tsx
// Renders a Skia Path with stroke + optional LinearGradient area fill.

import React, { memo } from 'react';
import { Path, LinearGradient, vec } from '@shopify/react-native-skia';
import type { SkPath } from '@shopify/react-native-skia';

export interface ChartPathProps {
  /** Stroke-only line path */
  linePath: SkPath;
  /** Closed area path for gradient fill (optional) */
  areaPath?: SkPath;
  /** Stroke color */
  strokeColor: string;
  /** Stroke width (default 2) */
  strokeWidth?: number;
  /** Gradient fill colors — { top: string, bottom: string } */
  fillGradient?: { top: string; bottom: string };
  /** Chart height — needed for gradient end point */
  height: number;
  /** Show a soft glow behind the line (dark/OLED themes only) */
  showGlow?: boolean;
  /** Glow color — defaults to strokeColor with reduced opacity */
  glowColor?: string;
}

function ChartPathComponent({
  linePath,
  areaPath,
  strokeColor,
  strokeWidth = 2,
  fillGradient,
  height,
  showGlow = false,
  glowColor,
}: ChartPathProps): React.JSX.Element {
  return (
    <>
      {/* Area fill (below the line) — 3-stop gradient for premium depth */}
      {areaPath && fillGradient && (
        <Path path={areaPath} style="fill">
          <LinearGradient
            start={vec(0, 0)}
            end={vec(0, height)}
            colors={[fillGradient.top, fillGradient.top, fillGradient.bottom]}
            positions={[0, 0.4, 1]}
          />
        </Path>
      )}

      {/* Glow layer — wider, semi-transparent stroke behind the crisp line */}
      {showGlow && (
        <Path
          path={linePath}
          style="stroke"
          strokeWidth={strokeWidth * 4}
          strokeCap="round"
          strokeJoin="round"
          color={glowColor ?? strokeColor}
          opacity={0.15}
        />
      )}

      {/* Stroke line */}
      <Path
        path={linePath}
        style="stroke"
        strokeWidth={strokeWidth}
        strokeCap="round"
        strokeJoin="round"
        color={strokeColor}
      />
    </>
  );
}

ChartPathComponent.displayName = 'ChartPath';

export const ChartPath = memo(ChartPathComponent);
