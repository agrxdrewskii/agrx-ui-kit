// src/hooks/usePress.ts
// Reusable spring-free press feedback hook
//
// Provides animated scale + opacity for any Pressable element.
// Uses crisp timing curves (80ms in, 150ms out) — no springs, no bounce.
//
// Usage:
//   const { animatedStyle, pressHandlers } = usePress('card');
//
//   <Animated.View style={[styles.card, animatedStyle]}>
//     <Pressable {...pressHandlers} onPress={onPress}>
//       {children}
//     </Pressable>
//   </Animated.View>

import { useCallback, useMemo } from 'react';
import {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';
import { timing, press, type PressPreset } from '../theme/tokens/animations';

export function usePress(preset: PressPreset = 'button') {
  const isPressed = useSharedValue(false);
  const cfg = press[preset];

  const animatedStyle = useAnimatedStyle(() => {
    'worklet';
    const targetScale = isPressed.value ? cfg.scale : 1;
    const targetOpacity = isPressed.value ? cfg.opacity : 1;

    return {
      transform: [{
        scale: withTiming(targetScale, isPressed.value ? timing.micro : timing.fast),
      }],
      opacity: withTiming(targetOpacity, isPressed.value ? timing.micro : timing.fast),
    };
  });

  const onPressIn = useCallback(() => {
    isPressed.value = true;
  }, [isPressed]);

  const onPressOut = useCallback(() => {
    isPressed.value = false;
  }, [isPressed]);

  const pressHandlers = useMemo(
    () => ({ onPressIn, onPressOut }),
    [onPressIn, onPressOut],
  );

  return { animatedStyle, pressHandlers };
}
