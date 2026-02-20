// src/components/primitives/MarketTicker.tsx
// Tier 0 Primitive - Market ticker component

import { memo } from 'react';
import { View } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

export interface MarkettickerProps {
  children?: React.ReactNode;
  style?: ViewStyle;
}

function MarketTickerComponent({ children, style }: MarkettickerProps): React.JSX.Element {
  return (
    <View style={[styles.container, style]}>
      {children}
    </View>
  );
}

MarketTickerComponent.displayName = 'MarketTicker';
export const MarketTicker = memo(MarketTickerComponent);

const styles = StyleSheet.create((_theme) => ({
  container: {
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
}));
