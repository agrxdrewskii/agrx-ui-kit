// src/components/charts/core/ChartCanvas.tsx
// Skia Canvas wrapped in GestureDetector with responsive onLayout sizing.

import React, { memo, useState, useCallback, createContext, useContext } from 'react';
import { View, LayoutChangeEvent } from 'react-native';
import { Canvas } from '@shopify/react-native-skia';
import { GestureDetector } from 'react-native-gesture-handler';
import type { GestureType } from 'react-native-gesture-handler';

export interface ChartDimensions {
  width: number;
  height: number;
}

const ChartDimensionsContext = createContext<ChartDimensions>({ width: 0, height: 0 });

export function useChartDimensions(): ChartDimensions {
  return useContext(ChartDimensionsContext);
}

interface ChartCanvasProps {
  /** Fixed height in pixels */
  height: number;
  /** Optional gesture — if not provided, no gesture detection wraps the canvas */
  gesture?: GestureType;
  children: React.ReactNode;
}

function ChartCanvasComponent({
  height,
  gesture,
  children,
}: ChartCanvasProps): React.JSX.Element {
  const [width, setWidth] = useState(0);

  const onLayout = useCallback((e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width;
    if (w > 0 && w !== width) setWidth(w);
  }, [width]);

  const dimensions: ChartDimensions = { width, height };

  const canvas = (
    <Canvas style={{ width, height }}>
      {width > 0 ? children : null}
    </Canvas>
  );

  return (
    <ChartDimensionsContext.Provider value={dimensions}>
      <View onLayout={onLayout} style={{ height }}>
        {gesture ? (
          <GestureDetector gesture={gesture}>
            {canvas}
          </GestureDetector>
        ) : (
          canvas
        )}
      </View>
    </ChartDimensionsContext.Provider>
  );
}

ChartCanvasComponent.displayName = 'ChartCanvas';

export const ChartCanvas = memo(ChartCanvasComponent);
