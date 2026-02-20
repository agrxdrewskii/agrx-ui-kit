// src/components/layouts/OptionsChainLayout.tsx
// Tier 2 Layout — ExpirationPicker + OptionsChain + conditional PayoffChart/GreeksDisplay

import React, { memo, useCallback } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { ExpirationPicker } from '../composites/ExpirationPicker';
import { OptionsChain } from '../composites/OptionsChain';
import { PayoffDiagram } from '../charts/composites/PayoffDiagram';
import { GreeksDisplay } from '../composites/GreeksDisplay';
import type { OptionContract } from '../composites/OptionsChainRow';

export interface OptionsChainLayoutProps {
  symbol: string;
  currentPrice: number;
  strikes: number[];
  calls: Record<number, OptionContract>;
  puts: Record<number, OptionContract>;
  expirations: string[];
  selectedExpiration: string;
  showGreeks: boolean;
  onExpirationChange: (exp: string) => void;
  onContractPress: (contract: OptionContract) => void;
  selectedContract?: OptionContract;
}

function OptionsChainLayoutComponent({
  currentPrice,
  strikes,
  calls,
  puts,
  expirations,
  selectedExpiration,
  showGreeks,
  onExpirationChange,
  onContractPress,
  selectedContract,
}: OptionsChainLayoutProps): React.JSX.Element {
  const handleExpirationChange = useCallback(
    (exp: string) => {
      onExpirationChange(exp);
    },
    [onExpirationChange],
  );

  const handleContractPress = useCallback(
    (contract: OptionContract) => {
      onContractPress(contract);
    },
    [onContractPress],
  );

  return (
    <View style={styles.container}>
      {/* Expiration picker */}
      <ExpirationPicker
        expirations={expirations}
        selected={selectedExpiration}
        onSelect={handleExpirationChange}
      />

      {/* Options chain */}
      <View style={styles.chainScroll}>
        <OptionsChain
          strikes={strikes}
          calls={calls}
          puts={puts}
          showGreeks={showGreeks}
          onContractPress={handleContractPress}
        />
      </View>

      {/* Selected contract detail */}
      {selectedContract && (
        <View style={styles.detailSection}>
          <PayoffDiagram
            config={{
              legs: [{
                type: selectedContract.type,
                strike: selectedContract.strike,
                premium: selectedContract.ask,
                quantity: 1,
                position: 'long',
              }],
              currentPrice,
            }}
          />
          <GreeksDisplay
            delta={selectedContract.greeks.delta}
            gamma={selectedContract.greeks.gamma}
            theta={selectedContract.greeks.theta}
            vega={selectedContract.greeks.vega}
          />
        </View>
      )}
    </View>
  );
}

OptionsChainLayoutComponent.displayName = 'OptionsChainLayout';
export const OptionsChainLayout = memo(OptionsChainLayoutComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    gap: theme.spacing.p2,
  },
  chainScroll: {
    flex: 1,
  },
  detailSection: {
    gap: theme.spacing.p3,
    paddingHorizontal: theme.spacing.p3,
    paddingBottom: theme.spacing.p4,
  },
}));
