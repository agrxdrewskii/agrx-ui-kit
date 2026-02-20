// src/components/primitives/PortfolioSummary.tsx
// Tier 0 Primitive - Portfolio summary component

import { memo } from 'react';
import { View } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

export interface PortfoliosummaryProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

function PortfolioSummaryComponent({ children, style }: PortfoliosummaryProps): React.JSX.Element {
  return (
    <View style={[styles.container, style]}>
      {children}
    </View>
  );
}

PortfolioSummaryComponent.displayName = 'PortfolioSummary';
export const PortfolioSummary = memo(PortfolioSummaryComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    gap: theme.spacing.p2,
  },
}));
