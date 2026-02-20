// src/components/primitives/Swipeable.tsx
// Tier 0 Primitive - Swipeable container component

import { memo, useRef } from 'react';
import { View, PanResponder, type GestureResponderEvent, type PanResponderGestureState, type ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

export interface SwipeableProps {
  children: React.ReactNode;
  style?: ViewStyle;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
}

const SWIPE_THRESHOLD = 50;

export const Swipeable = memo(function Swipeable({ children, style, onSwipeLeft, onSwipeRight }: SwipeableProps): React.JSX.Element {
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderRelease: (_evt: GestureResponderEvent, gestureState: PanResponderGestureState) => {
        if (gestureState.dx < -SWIPE_THRESHOLD) {
          onSwipeLeft?.();
        } else if (gestureState.dx > SWIPE_THRESHOLD) {
          onSwipeRight?.();
        }
      },
    })
  ).current;

  return (
    <View
      style={[styles.container, style]}
      {...panResponder.panHandlers}
    >
      {children}
    </View>
  );
});
Swipeable.displayName = 'Swipeable';

const styles = StyleSheet.create(() => ({
  container: {
    flex: 1,
  },
}));
