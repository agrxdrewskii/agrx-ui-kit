// src/components/charts/primitives/ChartLoadingSkeleton.tsx
// Animated shimmer placeholder for charts while data loads.
// Faint grid lines + pulsing sine wave path using Skia.

import React, { memo, useState, useCallback } from 'react';
import { View, LayoutChangeEvent } from 'react-native';
import {
  Canvas,
  Path,
  Line,
  Skia,
  vec,
} from '@shopify/react-native-skia';
import { useUnistyles } from 'react-native-unistyles';
import {
  useDerivedValue,
  useSharedValue,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';

export interface ChartLoadingSkeletonProps {
  height: number;
}

const GRID_LINES = 4;
const GRID_KEYS = ['g0', 'g1', 'g2', 'g3'] as const;
const PADDING = { top: 8, right: 52, bottom: 24, left: 8 };

function ChartLoadingSkeletonComponent({
  height,
}: ChartLoadingSkeletonProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const [width, setWidth] = useState(0);

  const onLayout = useCallback((e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width;
    if (w > 0) setWidth(w);
  }, []);

  // Animated phase for sine wave shimmer
  const phase = useSharedValue(0);

  React.useEffect(() => {
    phase.value = withRepeat(
      withTiming(Math.PI * 2, { duration: 3000, easing: Easing.linear }),
      -1,
      false,
    );
  }, [phase]);

  // Build animated sine wave path
  const wavePath = useDerivedValue(() => {
    if (width <= 0) return Skia.Path.Make();

    const p = Skia.Path.Make();
    const plotW = width - PADDING.left - PADDING.right;
    const plotH = height - PADDING.top - PADDING.bottom;
    const midY = PADDING.top + plotH * 0.5;
    const amplitude = plotH * 0.2;
    const steps = Math.max(20, Math.floor(plotW / 4));

    for (let i = 0; i <= steps; i++) {
      const x = PADDING.left + (i / steps) * plotW;
      const t = (i / steps) * Math.PI * 3 + phase.value;
      const y = midY + Math.sin(t) * amplitude;

      if (i === 0) p.moveTo(x, y);
      else p.lineTo(x, y);
    }

    return p;
  }, [width, height, phase]);

  const gridColor = theme.colors.separator;
  const waveColor = theme.colors.tertiaryLabel;
  const plotW = width - PADDING.left - PADDING.right;
  const plotH = height - PADDING.top - PADDING.bottom;

  return (
    <View onLayout={onLayout} style={{ height, opacity: 0.4 }}>
      {width > 0 && (
        <Canvas style={{ width, height }}>
          {/* Faint grid lines */}
          {GRID_KEYS.map((key, i) => {
            const y = PADDING.top + (plotH / (GRID_LINES - 1)) * i;
            return (
              <Line
                key={key}
                p1={vec(PADDING.left, y)}
                p2={vec(PADDING.left + plotW, y)}
                color={gridColor}
                strokeWidth={0.5}
              />
            );
          })}

          {/* Animated wave */}
          <Path
            path={wavePath}
            style="stroke"
            strokeWidth={1.5}
            strokeCap="round"
            color={waveColor}
          />
        </Canvas>
      )}
    </View>
  );
}

ChartLoadingSkeletonComponent.displayName = 'ChartLoadingSkeleton';

export const ChartLoadingSkeleton = memo(ChartLoadingSkeletonComponent);
