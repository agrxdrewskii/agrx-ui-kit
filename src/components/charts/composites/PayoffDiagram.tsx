// src/components/charts/composites/PayoffDiagram.tsx
// Multi-leg options payoff diagram.
// Green fill above zero, red fill below zero, breakeven markers, current price line.
// Supports 1-4 legs (single options, spreads, condors, butterflies).

import React, { memo, useMemo, useState, useCallback } from 'react';
import { View, LayoutChangeEvent } from 'react-native';
import {
  Canvas,
  Path,
  Line,
  Circle,
  Text,
  Skia,
  useFont,
  vec,
} from '@shopify/react-native-skia';
import { useUnistyles } from 'react-native-unistyles';
import { useChartColors } from '../core/useChartColors';
import type { PayoffConfig, PayoffLeg } from '../core/chartTypes';

const PADDING = { top: 20, right: 16, bottom: 28, left: 16 };
const SAMPLE_POINTS = 200;

export interface PayoffDiagramProps {
  config: PayoffConfig;
  height?: number;
}

/** Compute P&L for a single leg at a given underlying price */
function legPayoff(leg: PayoffLeg, price: number): number {
  const direction = leg.position === 'long' ? 1 : -1;
  let intrinsic: number;

  if (leg.type === 'call') {
    intrinsic = Math.max(price - leg.strike, 0);
  } else {
    intrinsic = Math.max(leg.strike - price, 0);
  }

  return (intrinsic - leg.premium) * direction * leg.quantity;
}

/** Compute composite P&L across all legs */
export function compositePayoff(legs: PayoffLeg[], price: number): number {
  return legs.reduce((sum, leg) => sum + legPayoff(leg, price), 0);
}

/** Find approximate breakeven prices via sign changes */
export function findBreakevens(
  legs: PayoffLeg[],
  priceMin: number,
  priceMax: number,
  steps: number,
): number[] {
  const breakevens: number[] = [];
  const step = (priceMax - priceMin) / steps;
  let prevPl = compositePayoff(legs, priceMin);

  for (let i = 1; i <= steps; i++) {
    const price = priceMin + step * i;
    const pl = compositePayoff(legs, price);

    if ((prevPl < 0 && pl >= 0) || (prevPl >= 0 && pl < 0)) {
      // Linear interpolation for more precise breakeven
      const ratio = Math.abs(prevPl) / (Math.abs(prevPl) + Math.abs(pl));
      breakevens.push(priceMin + step * (i - 1 + ratio));
    }
    prevPl = pl;
  }

  return breakevens;
}

function PayoffDiagramComponent({
  config,
  height = 180,
}: PayoffDiagramProps): React.JSX.Element | null {
  const { theme } = useUnistyles();
  const chartColors = useChartColors();
  const [width, setWidth] = useState(0);

  const monoFont = useFont(
    require('@expo-google-fonts/jetbrains-mono/400Regular/JetBrainsMono_400Regular.ttf'),
    9,
  );
  const labelFont = useFont(
    require('@expo-google-fonts/inter/500Medium/Inter_500Medium.ttf'),
    9,
  );

  const onLayout = useCallback((e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width;
    if (w > 0) setWidth(w);
  }, []);

  const { legs, currentPrice } = config;

  const chartData = useMemo(() => {
    if (legs.length === 0 || width <= 0) return null;

    const plotW = width - PADDING.left - PADDING.right;
    const plotH = height - PADDING.top - PADDING.bottom;

    // Price range: ±30% around current price
    const priceMin = currentPrice * 0.7;
    const priceMax = currentPrice * 1.3;
    const priceRange = priceMax - priceMin;

    // Sample P&L across price range
    const samples: Array<{ price: number; pl: number }> = [];
    for (let i = 0; i <= SAMPLE_POINTS; i++) {
      const price = priceMin + (priceRange * i) / SAMPLE_POINTS;
      samples.push({ price, pl: compositePayoff(legs, price) });
    }

    // Find min/max P&L for Y scaling
    let plMin = Infinity;
    let plMax = -Infinity;
    for (const s of samples) {
      if (s.pl < plMin) plMin = s.pl;
      if (s.pl > plMax) plMax = s.pl;
    }

    // Ensure zero is always visible
    plMin = Math.min(plMin, 0);
    plMax = Math.max(plMax, 0);
    const plRange = plMax - plMin || 1;
    const yPad = plRange * 0.1;
    plMin -= yPad;
    plMax += yPad;
    const totalPlRange = plMax - plMin;

    const toX = (price: number) => PADDING.left + ((price - priceMin) / priceRange) * plotW;
    const toY = (pl: number) => PADDING.top + ((plMax - pl) / totalPlRange) * plotH;
    const zeroY = toY(0);

    // Build gain path (above zero) and loss path (below zero)
    const gainPath = Skia.Path.Make();
    const lossPath = Skia.Path.Make();

    // Gain: area between line and zero when P&L > 0
    gainPath.moveTo(toX(samples[0]!.price), zeroY);
    for (const s of samples) {
      gainPath.lineTo(toX(s.price), Math.min(toY(s.pl), zeroY));
    }
    gainPath.lineTo(toX(samples[samples.length - 1]!.price), zeroY);
    gainPath.close();

    // Loss: area between line and zero when P&L < 0
    lossPath.moveTo(toX(samples[0]!.price), zeroY);
    for (const s of samples) {
      lossPath.lineTo(toX(s.price), Math.max(toY(s.pl), zeroY));
    }
    lossPath.lineTo(toX(samples[samples.length - 1]!.price), zeroY);
    lossPath.close();

    // Payoff line
    const linePath = Skia.Path.Make();
    linePath.moveTo(toX(samples[0]!.price), toY(samples[0]!.pl));
    for (let i = 1; i < samples.length; i++) {
      linePath.lineTo(toX(samples[i]!.price), toY(samples[i]!.pl));
    }

    // Breakevens
    const breakevens = findBreakevens(legs, priceMin, priceMax, 1000);
    const breakevenXs = breakevens.map(toX);

    // Current price position
    const currentX = toX(currentPrice);
    const currentPl = compositePayoff(legs, currentPrice);
    const currentY = toY(currentPl);

    // Max profit / max loss labels
    const maxProfit = plMax - yPad;
    const maxLoss = plMin + yPad;

    return {
      gainPath,
      lossPath,
      linePath,
      zeroY,
      breakevenXs,
      breakevens,
      currentX,
      currentY,
      currentPl,
      maxProfit,
      maxLoss,
      plotW,
      plotH,
    };
  }, [legs, currentPrice, width, height]);

  if (legs.length === 0 || !monoFont || !labelFont) return null;

  return (
    <View onLayout={onLayout} style={{ height }}>
      {width > 0 && chartData && (
        <Canvas style={{ width, height }}>
          {/* Gain zone fill */}
          <Path
            path={chartData.gainPath}
            color={chartColors.gainFill}
            style="fill"
          />

          {/* Loss zone fill */}
          <Path
            path={chartData.lossPath}
            color={chartColors.lossFill}
            style="fill"
          />

          {/* Zero line */}
          <Line
            p1={vec(PADDING.left, chartData.zeroY)}
            p2={vec(PADDING.left + chartData.plotW, chartData.zeroY)}
            color={theme.colors.separator}
            strokeWidth={0.5}
          />

          {/* Breakeven dashed lines */}
          {chartData.breakevenXs.map((bx, i) => (
            <React.Fragment key={`be-${chartData.breakevens[i]}`}>
              <Line
                p1={vec(bx, PADDING.top)}
                p2={vec(bx, PADDING.top + chartData.plotH)}
                color={theme.colors.warn}
                strokeWidth={1}
                style="stroke"
              />
              <Text
                x={bx - 20}
                y={PADDING.top - 4}
                text={`BE €${(chartData.breakevens[i] ?? 0).toFixed(0)}`}
                font={labelFont}
                color={theme.colors.warn}
              />
            </React.Fragment>
          ))}

          {/* Payoff line */}
          <Path
            path={chartData.linePath}
            color={theme.colors.accent}
            style="stroke"
            strokeWidth={2}
            strokeCap="round"
            strokeJoin="round"
          />

          {/* Current price marker */}
          <Line
            p1={vec(chartData.currentX, PADDING.top)}
            p2={vec(chartData.currentX, PADDING.top + chartData.plotH)}
            color={theme.colors.secondaryLabel}
            strokeWidth={0.5}
          />
          <Circle
            cx={chartData.currentX}
            cy={chartData.currentY}
            r={4}
            color={theme.colors.accent}
          />

          {/* Current price label */}
          <Text
            x={chartData.currentX - 15}
            y={height - 4}
            text={`€${currentPrice.toFixed(0)}`}
            font={monoFont}
            color={theme.colors.label}
          />

          {/* Max profit label */}
          {chartData.maxProfit > 0 && (
            <Text
              x={PADDING.left + chartData.plotW - 60}
              y={PADDING.top + 12}
              text={`+€${chartData.maxProfit.toFixed(0)}`}
              font={monoFont}
              color={chartColors.gain}
            />
          )}

          {/* Max loss label */}
          {chartData.maxLoss < 0 && (
            <Text
              x={PADDING.left + 4}
              y={PADDING.top + chartData.plotH - 4}
              text={`-€${Math.abs(chartData.maxLoss).toFixed(0)}`}
              font={monoFont}
              color={chartColors.loss}
            />
          )}
        </Canvas>
      )}
    </View>
  );
}

PayoffDiagramComponent.displayName = 'PayoffDiagram';

export const PayoffDiagram = memo(PayoffDiagramComponent);
