// src/components/composites/DailyChallengeCard.tsx
// Tier 1 Composite - Daily challenge card component

import { memo } from 'react';
import type { ViewStyle } from 'react-native';
import { GlassCard } from '../primitives/GlassCard';

export interface DailychallengecardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  item?: unknown;
}

function DailyChallengeCardComponent({
  children,
  style,
  item: _item,
}: DailychallengecardProps): React.JSX.Element {
  return (
    <GlassCard variant="solid" style={style}>
      {children}
    </GlassCard>
  );
}

DailyChallengeCardComponent.displayName = 'DailyChallengeCard';
export const DailyChallengeCard = memo(DailyChallengeCardComponent);
