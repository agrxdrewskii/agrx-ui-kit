// src/components/composites/OptionsChain.tsx
// Tier 1 Composite — Column headers + list of OptionsChainRow

import React, { memo, useCallback } from 'react';
import { View } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { StyleSheet } from 'react-native-unistyles';
import { Text } from '../primitives';
import { OptionsChainRow } from './OptionsChainRow';
import type { OptionContract } from './OptionsChainRow';

export interface OptionsChainProps {
  strikes: number[];
  calls: Record<number, OptionContract>;
  puts: Record<number, OptionContract>;
  showGreeks: boolean;
  onContractPress: (contract: OptionContract) => void;
  /** Current underlying price — used for ITM/OTM depth coloring */
  currentPrice?: number;
}

const ChainHeader = memo(function ChainHeader() {
  return (
    <>
      {/* Main header row */}
      <View style={styles.headerRow}>
        <View style={styles.sideHeader}>
          <Text variant="caption1" style={styles.headerLabel}>Calls</Text>
        </View>
        <View style={styles.centerHeader}>
          <Text variant="caption1" style={styles.headerLabel}>Strike</Text>
        </View>
        <View style={styles.sideHeader}>
          <Text variant="caption1" style={styles.headerLabel}>Puts</Text>
        </View>
      </View>

      {/* Sub-header row */}
      <View style={styles.headerRow}>
        <View style={styles.subHeaderSide}>
          <Text variant="caption2" style={styles.subLabel}>Bid</Text>
          <Text variant="caption2" style={styles.subLabel}>Ask</Text>
          <Text variant="caption2" style={styles.subLabel}>Last</Text>
        </View>
        <View style={styles.centerHeader} />
        <View style={styles.subHeaderSide}>
          <Text variant="caption2" style={styles.subLabel}>Bid</Text>
          <Text variant="caption2" style={styles.subLabel}>Ask</Text>
          <Text variant="caption2" style={styles.subLabel}>Last</Text>
        </View>
      </View>
    </>
  );
});
ChainHeader.displayName = 'ChainHeader';

function OptionsChainComponent({
  strikes,
  calls,
  puts,
  showGreeks,
  onContractPress,
  currentPrice,
}: OptionsChainProps): React.JSX.Element {
  const renderItem = useCallback(
    ({ item: strike }: { item: number }) => (
      <OptionsChainRow
        strike={strike}
        call={calls[strike]}
        put={puts[strike]}
        showGreeks={showGreeks}
        onContractPress={onContractPress}
        currentPrice={currentPrice}
      />
    ),
    [calls, puts, showGreeks, onContractPress, currentPrice],
  );

  return (
    <FlashList
      data={strikes}
      renderItem={renderItem}

      ListHeaderComponent={ChainHeader}
      keyExtractor={String}
    />
  );
}

OptionsChainComponent.displayName = 'OptionsChain';

const OptionsChain = memo(OptionsChainComponent);
export { OptionsChain };

const styles = StyleSheet.create((theme) => ({
  container: {
    gap: theme.spacing.p1,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.p2,
  },
  sideHeader: {
    flex: 1,
    alignItems: 'center',
  },
  centerHeader: {
    width: 64,
    alignItems: 'center',
  },
  headerLabel: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.secondaryLabel,
  },
  subHeaderSide: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  subLabel: {
    color: theme.colors.tertiaryLabel,
  },
}));
