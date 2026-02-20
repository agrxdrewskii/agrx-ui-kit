// src/components/composites/TradingInterface.tsx
// Tier 1 Composite — Mode-aware wrapper that switches between Simple and Advanced trading views

import React, { memo } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { useModeStore } from '../../stores/useModeStore';
import { SimpleTradingView } from './SimpleTradingView';
import type { SimpleTradingViewProps } from './SimpleTradingView';
import { AdvancedTradingView } from './AdvancedTradingView';

export type TradingInterfaceProps = SimpleTradingViewProps;

function TradingInterfaceComponent(props: TradingInterfaceProps): React.JSX.Element {
  const mode = useModeStore((s) => s.mode);

  return (
    <View style={styles.container}>
      {mode === 'simple' ? (
        <SimpleTradingView {...props} />
      ) : (
        <AdvancedTradingView
          symbol={props.symbol}
          name={props.name}
          price={props.price}
          change={props.change}
          changePercent={props.changePercent}
        />
      )}
    </View>
  );
}

TradingInterfaceComponent.displayName = 'TradingInterface';

export const TradingInterface = memo(TradingInterfaceComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
}));
