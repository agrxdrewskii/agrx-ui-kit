// src/components/composites/OptionsChain.tsx
// Tier 1 Composite — Scrollable FlashList of single-side OptionsChainRow items

import React, { memo, useCallback } from 'react';
import { FlashList } from '@shopify/flash-list';
import { StyleSheet } from 'react-native-unistyles';
import { OptionsChainRow } from './OptionsChainRow';
import type { OptionContract } from './OptionsChainRow';

export interface OptionsChainProps {
  strikes: number[];
  calls: Record<number, OptionContract>;
  puts: Record<number, OptionContract>;
  showGreeks: boolean;
  contractType: 'call' | 'put';
  onContractPress: (contract: OptionContract) => void;
  currentPrice?: number;
  selectedContractId?: string;
}

function OptionsChainComponent({
  strikes,
  calls,
  puts,
  showGreeks,
  contractType,
  onContractPress,
  currentPrice,
  selectedContractId,
}: OptionsChainProps): React.JSX.Element {
  const renderItem = useCallback(
    ({ item: strike }: { item: number }) => {
      const contract = contractType === 'call' ? calls[strike] : puts[strike];
      return (
        <OptionsChainRow
          strike={strike}
          call={calls[strike]}
          put={puts[strike]}
          showGreeks={showGreeks}
          contractType={contractType}
          onContractPress={onContractPress}
          currentPrice={currentPrice}
          isSelected={contract?.id === selectedContractId}
        />
      );
    },
    [calls, puts, showGreeks, contractType, onContractPress, currentPrice, selectedContractId],
  );

  return (
    <FlashList
      data={strikes}
      renderItem={renderItem}
      keyExtractor={String}
      contentContainerStyle={styles.listContent}
    />
  );
}

OptionsChainComponent.displayName = 'OptionsChain';
const OptionsChain = memo(OptionsChainComponent);
export { OptionsChain };

const styles = StyleSheet.create((theme) => ({
  listContent: {
    paddingBottom: theme.spacing.p4,
  },
}));
