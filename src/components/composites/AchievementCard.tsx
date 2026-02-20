// src/components/composites/AchievementCard.tsx
// Tier 1 Composite - Achievement card component

import { memo } from 'react';
import type { ViewStyle } from 'react-native';
import { GlassCard } from '../primitives/GlassCard';

export interface AchievementcardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  item?: unknown;
}

function AchievementCardComponent({
  children,
  style,
  item: _item,
}: AchievementcardProps): React.JSX.Element {
  return (
    <GlassCard variant="solid" style={style}>
      {children}
    </GlassCard>
  );
}

AchievementCardComponent.displayName = 'AchievementCard';
export const AchievementCard = memo(AchievementCardComponent);
