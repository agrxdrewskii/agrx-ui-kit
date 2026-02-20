// src/components/primitives/ColorPalette.tsx
// Tier 0 Primitive - Market-aware color palette hook

import { useMemo } from 'react';
import { useUnistyles } from 'react-native-unistyles';
import { usePortfolio } from '../../hooks/useAccountStore';

export function useColorPalette() {
  const { data: portfolio } = usePortfolio();
  const { theme } = useUnistyles();

  return useMemo(() => {
    const isPositiveMarket = (portfolio?.change24h ?? 0) >= 0;

    return {
      // Dynamic accent based on market sentiment
      accent: isPositiveMarket ? theme.colors.gain : theme.colors.loss,

      // Semantic colors based on market state
      gain: theme.colors.gain,
      loss: theme.colors.loss,
      warn: theme.colors.warn,

      // Neutral colors
      textPrimary: theme.colors.label,
      textSecondary: theme.colors.secondaryLabel,
      textMuted: theme.colors.tertiaryLabel,

      // Background colors
      background: theme.colors.background,
      secondaryBackground: theme.colors.secondaryBackground,

      // Border colors
      separator: theme.colors.separator,
    };
  }, [portfolio?.change24h, theme]);
}
