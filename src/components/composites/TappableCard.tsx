// src/components/composites/TappableCard.tsx
// Tier 1 Composite - Card with touch handlers and visual feedback

import { memo, useState } from 'react';
import { Pressable } from 'react-native';
import type { ViewStyle, StyleProp } from 'react-native';
import Animated from 'react-native-reanimated';
import { StyleSheet } from 'react-native-unistyles';
import { GlassCard } from '../primitives';
import { Animation, type AnimationType } from '../primitives/Animation';
import { usePress } from '../../hooks/usePress';

export interface TappableCardProps {
  children: React.ReactNode;
  onPress?: () => void;
  onLongPress?: () => void;
  style?: StyleProp<ViewStyle>;
  feedback?: 'none' | 'scale' | 'glow';
  disabled?: boolean;
}

function TappableCardComponent({
  children,
  onPress,
  onLongPress,
  style,
  feedback = 'scale',
  disabled = false,
}: TappableCardProps): React.JSX.Element {
  const { animatedStyle, pressHandlers } = usePress('card');
  const [animationType, setAnimationType] = useState<AnimationType | null>(null);

  const handlePress = () => {
    if (disabled) return;

    if (feedback === 'scale') {
      setAnimationType('pulse');
    } else if (feedback === 'glow') {
      setAnimationType('glow');
    }

    onPress?.();
  };

  const handleAnimationComplete = () => {
    setAnimationType(null);
  };

  return (
    <Animated.View style={animatedStyle}>
      <Pressable
        onPress={handlePress}
        onLongPress={onLongPress}
        {...pressHandlers}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityLabel="Tappable card"
        accessibilityState={{ disabled }}
      >
        <GlassCard
          style={[
            styles.container,
            disabled && styles.disabled,
            style,
          ]}
        >
        {children}

        {/* Feedback animation overlay */}
        {animationType && (
          <Animation
            type={animationType}
            trigger
            onComplete={handleAnimationComplete}
          >
            {/* Animation renders on top of card */}
          </Animation>
        )}
        </GlassCard>
      </Pressable>
    </Animated.View>
  );
}

TappableCardComponent.displayName = 'TappableCard';
export const TappableCard = memo(TappableCardComponent);

const styles = StyleSheet.create((_theme) => ({
  container: {
    // Card styles are inherited
  },

  disabled: {
    opacity: 0.5,
  },
}));
