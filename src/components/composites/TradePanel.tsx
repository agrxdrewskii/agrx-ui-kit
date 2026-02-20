// src/components/primitives/TradePanel.tsx
// Tier 0 Primitive - Trade panel component

import { memo } from 'react';
import { View } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

export interface TradepanelProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

function TradePanelComponent({ children, style }: TradepanelProps): React.JSX.Element {
  return (
    <View style={[styles.container, style]}>
      {children}
    </View>
  );
}

TradePanelComponent.displayName = 'TradePanel';
export const TradePanel = memo(TradePanelComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    backgroundColor: theme.colors.tertiaryBackground,
    borderTopLeftRadius: theme.radii.lg,
    borderTopRightRadius: theme.radii.lg,
    padding: theme.spacing.cardPadding,
    height: '80%',
  },
}));
