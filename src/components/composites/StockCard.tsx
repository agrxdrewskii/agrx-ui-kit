// src/components/composites/StockCard.tsx
// Tier 1 Composite - Stock card component

import { memo } from 'react';
import type { ViewStyle } from 'react-native';
import { GlassCard } from '../primitives/GlassCard';

export interface StockcardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  item?: unknown;
}

function StockCardComponent({ children, style, item: _item }: StockcardProps): React.JSX.Element {
  return (
    <GlassCard variant="solid" style={style}>
      {children}
    </GlassCard>
  );
}

StockCardComponent.displayName = 'StockCard';
export const StockCard = memo(StockCardComponent);
