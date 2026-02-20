// src/components/composites/CelebrationEffect.tsx
// Tier 1 Composite - Triggers celebration animations on achievements

import { memo, useEffect, useState } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Animation, type AnimationType } from '../primitives';

export type CelebrationTrigger =
  | 'profitable_trade'
  | 'portfolio_milestone'
  | 'achievement_unlocked'
  | 'contest_won';

const CONFETTI_OFFSETS = [
  { key: 'confetti-a', top: -50, left: -30 },
  { key: 'confetti-b', top: -20, left: 30 },
  { key: 'confetti-c', top: -50, left: -30 },
  { key: 'confetti-d', top: -20, left: 30 },
  { key: 'confetti-e', top: -50, left: -30 },
  { key: 'confetti-f', top: -20, left: 30 },
] as const;

export interface CelebrationEffectProps {
  trigger?: CelebrationTrigger;
  onAnimationStart?: (type: AnimationType) => void;
  onAnimationEnd?: () => void;
}

// Achievement definitions that trigger celebrations
const _ACHIEVEMENTS: { key: string; trigger: CelebrationTrigger }[] = [
  { key: 'first_trade', trigger: 'profitable_trade' },
  { key: 'portfolio_10k', trigger: 'portfolio_milestone' },
  { key: 'portfolio_100k', trigger: 'portfolio_milestone' },
  { key: 'streak_7_days', trigger: 'profitable_trade' },
  { key: 'streak_30_days', trigger: 'profitable_trade' },
];

function CelebrationEffectComponent({
  trigger,
  onAnimationStart,
  onAnimationEnd,
}: CelebrationEffectProps): React.JSX.Element | null {
  const [animationType, setAnimationType] = useState<AnimationType | undefined>(undefined);
  const [showConfetti, setShowConfetti] = useState(false);

  // Handle trigger prop changes
  useEffect(() => {
    if (trigger) {
      // Determine animation type based on trigger
      let newAnimationType: AnimationType | undefined = undefined;

      if (trigger === 'profitable_trade') {
        newAnimationType = 'confetti';
      } else if (trigger === 'portfolio_milestone') {
        newAnimationType = 'glow';
      } else if (trigger === 'achievement_unlocked') {
        newAnimationType = 'success';
      } else if (trigger === 'contest_won') {
        newAnimationType = 'pulse';
      }

      setAnimationType(newAnimationType);
      setShowConfetti(true);
      if (newAnimationType) {
        onAnimationStart?.(newAnimationType);
      }

      // Reset after animation
      const timer = setTimeout(() => {
        setAnimationType(undefined);
        setShowConfetti(false);
        onAnimationEnd?.();
      }, 2000);

      return () => clearTimeout(timer);
    }
    return undefined;
  }, [trigger, onAnimationStart, onAnimationEnd]);

  if (!animationType && !showConfetti) {
    return null; // No animation to show
  }

  return (
    <>
      {/* Confetti */}
      {showConfetti && (
        <View style={styles.confettiContainer}>
          {/* Multiple confetti bursts with varied positions for visual effect */}
          {CONFETTI_OFFSETS.map((offset) => (
            <View key={offset.key} style={{ position: 'absolute', top: offset.top, left: offset.left }}>
              <Animation type="confetti" trigger />
            </View>
          ))}
        </View>
      )}

      {/* Main animation */}
      <Animation type={animationType} />
    </>
  );
}

CelebrationEffectComponent.displayName = 'CelebrationEffect';
export const CelebrationEffect = memo(CelebrationEffectComponent);

const styles = StyleSheet.create((_theme) => ({
  confettiContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    pointerEvents: 'none',
    zIndex: 9998,
  },
}));
