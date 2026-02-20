// src/components/composites/PlandLcard.tsx
// Tier 1 Composite - P&L Share card component

import { memo } from 'react';
import type { ViewStyle } from 'react-native';
import { GlassCard } from '../primitives/GlassCard';

export interface PlandLcardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  item?: unknown;
}

function PlandLcardComponent({ children, style, item: _item }: PlandLcardProps): React.JSX.Element {
  return (
    <GlassCard variant="solid" style={style}>
      {children}
    </GlassCard>
  );
}

PlandLcardComponent.displayName = 'PlandLcard';
export const PlandLcard = memo(PlandLcardComponent);
