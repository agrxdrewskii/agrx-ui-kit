// src/components/charts/core/useChartGesture.ts
// Pan gesture for crosshair scrubbing.
// Long-press (200ms) activates, release deactivates.
// Returns gesture config + shared values for crosshair positioning.

import { useMemo } from 'react';
import { Gesture } from 'react-native-gesture-handler';
import type { GestureType } from 'react-native-gesture-handler';
import { useSharedValue, runOnJS } from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';

export interface ChartGestureState {
  /** Current finger X position (px) */
  fingerX: SharedValue<number>;
  /** Current finger Y position (px) */
  fingerY: SharedValue<number>;
  /** Whether crosshair is active */
  isActive: SharedValue<boolean>;
  /** The composed gesture to pass to ChartCanvas */
  gesture: GestureType;
}

function triggerActivationHaptic(): void {
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
}

function triggerSelectionHaptic(): void {
  Haptics.selectionAsync();
}

function triggerBoundaryHaptic(): void {
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
}

export function useChartGesture(
  /** Optional: total number of data points for boundary detection */
  _dataLength?: number,
): ChartGestureState {
  const fingerX = useSharedValue(0);
  const fingerY = useSharedValue(0);
  const isActive = useSharedValue(false);
  const lastHapticIdx = useSharedValue(-1);

  const gesture = useMemo(() => {
    return Gesture.Pan()
      .activateAfterLongPress(200)
      .onStart((e) => {
        'worklet';
        isActive.value = true;
        fingerX.value = e.x;
        fingerY.value = e.y;
        lastHapticIdx.value = -1;
        runOnJS(triggerActivationHaptic)();
      })
      .onChange((e) => {
        'worklet';
        fingerX.value = e.x;
        fingerY.value = e.y;
      })
      .onEnd(() => {
        'worklet';
        isActive.value = false;
        lastHapticIdx.value = -1;
      })
      .onFinalize(() => {
        'worklet';
        isActive.value = false;
        lastHapticIdx.value = -1;
      });
  }, [fingerX, fingerY, isActive, lastHapticIdx]);

  return { fingerX, fingerY, isActive, gesture };
}

/**
 * Call this from a useDerivedValue watching dataIndex to fire per-point haptics.
 * Should be invoked inside a worklet context.
 */
export function fireSelectionHaptic(
  currentIndex: number,
  lastIndex: SharedValue<number>,
  dataLength?: number,
): void {
  'worklet';
  if (currentIndex === lastIndex.value) return;
  lastIndex.value = currentIndex;

  // Boundary haptic at first/last data point
  if (dataLength != null && (currentIndex === 0 || currentIndex === dataLength - 1)) {
    runOnJS(triggerBoundaryHaptic)();
  } else {
    runOnJS(triggerSelectionHaptic)();
  }
}
