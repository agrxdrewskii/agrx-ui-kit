// src/components/layouts/FuturesTabLayout.tsx
// Tier 2 Layout — Full futures trading screen layout

import React, { memo, useCallback, useMemo } from 'react';
import { View, Pressable } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Text, IconButton } from '../primitives';
import { MarginHealthBar } from '../primitives/MarginHealthBar';
import ContractCard from '../composites/ContractCard';
import ContractExpiryPicker from '../composites/ContractExpiryPicker';
import FuturesPositionListItem from '../composites/FuturesPositionListItem';
import { useModeStore } from '../../stores/useModeStore';
import type { FuturesContract } from '../composites/ContractCard';
import type { FuturesPosition } from '../composites/FuturesPositionListItem';

export interface FuturesTabLayoutProps {
  contracts: FuturesContract[];
  selectedContract: FuturesContract;
  positions?: FuturesPosition[];
  marginHealth: number;
  onContractSelect: (id: string) => void;
  onBuy: () => void;
  onSell: () => void;
  onBack?: () => void;
}

function FuturesTabLayoutComponent({
  contracts,
  selectedContract,
  positions,
  marginHealth,
  onContractSelect,
  onBuy,
  onSell,
  onBack,
}: FuturesTabLayoutProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const insets = useSafeAreaInsets();
  const toggleMode = useModeStore((s) => s.toggleMode);
  const mode = useModeStore((s) => s.mode);

  const handleBack = useCallback(() => {
    onBack?.();
  }, [onBack]);

  const handleToggleMode = useCallback(() => {
    toggleMode();
  }, [toggleMode]);

  const handleBuy = useCallback(() => {
    onBuy();
  }, [onBuy]);

  const handleSell = useCallback(() => {
    onSell();
  }, [onSell]);

  const handleContractSelect = useCallback(
    (id: string) => {
      onContractSelect(id);
    },
    [onContractSelect],
  );

  // FTSE25 index reference (the selected contract's last price)
  const indexPrice = selectedContract.lastPrice;
  const indexChange = selectedContract.change;

  const positionsData = useMemo(() => positions ?? [], [positions]);

  const renderPositionItem = useCallback(
    ({ item: pos }: { item: FuturesPosition }) => <FuturesPositionListItem position={pos} />,
    [],
  );

  const keyExtractorPosition = useCallback(
    (item: FuturesPosition) => `${item.contract.id}-${item.side}`,
    [],
  );

  const ListHeader = useCallback(
    () => (
      <>
        {/* Header */}
        <View style={styles.header}>
          {onBack && (
            <Pressable
              onPress={handleBack}
              style={styles.backButton}
              accessibilityLabel="Go back"
              accessibilityRole="button"
            >
              <Ionicons name="chevron-back" size={24} color={theme.colors.label} />
            </Pressable>
          )}
          <Text variant="largeTitle" style={styles.title}>
            Futures
          </Text>
          <IconButton
            name={mode === 'simple' ? 'options-outline' : 'options'}
            onPress={handleToggleMode}
          />
        </View>

        {/* Margin health bar (persistent) */}
        <View style={styles.section}>
          <Text variant="caption1" style={styles.sectionLabel}>
            {mode === 'simple' ? 'Account Safety' : 'Margin Health'}
          </Text>
          <MarginHealthBar health={marginHealth} height={8} />
        </View>

        {/* FTSE25 index reference */}
        <View style={styles.indexRef}>
          <Text variant="headline" style={styles.indexSymbol}>
            FTSE/ATHEX 25
          </Text>
          <View style={styles.indexPriceRow}>
            <Text variant="title2" style={styles.indexPrice}>
              {indexPrice.toFixed(2)}
            </Text>
            <Text
              variant="body"
              style={{
                color: indexChange >= 0 ? theme.colors.gain : theme.colors.loss,
                ...theme.typography.bodySemiBold,
                fontFamily: theme.fontFamily.mono,
              }}
            >
              {indexChange >= 0 ? '+' : '−'}
              {Math.abs(indexChange).toFixed(2)}%
            </Text>
          </View>
        </View>

        {/* Expiry picker */}
        <ContractExpiryPicker
          contracts={contracts}
          selectedId={selectedContract.id}
          onSelect={handleContractSelect}
        />

        {/* Selected contract card */}
        <View style={styles.section}>
          <ContractCard contract={selectedContract} onBuy={handleBuy} onSell={handleSell} />
        </View>

        {/* Positions section header */}
        {positionsData.length > 0 && (
          <View style={styles.section}>
            <Text variant="headline" style={styles.sectionTitle}>
              Open Positions
            </Text>
          </View>
        )}
      </>
    ),
    [
      onBack,
      handleBack,
      theme.colors.label,
      theme.colors.gain,
      theme.colors.loss,
      theme.typography.bodySemiBold,
      theme.fontFamily.mono,
      mode,
      handleToggleMode,
      marginHealth,
      indexPrice,
      indexChange,
      contracts,
      selectedContract,
      handleContractSelect,
      handleBuy,
      handleSell,
      positionsData.length,
    ],
  );

  const ListFooter = useCallback(() => <View style={styles.bottomSpacer} />, []);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <FlashList
        data={positionsData}
        renderItem={renderPositionItem}
        keyExtractor={keyExtractorPosition}
        ListHeaderComponent={ListHeader}
        ListFooterComponent={ListFooter}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

FuturesTabLayoutComponent.displayName = 'FuturesTabLayout';

export const FuturesTabLayout = memo(FuturesTabLayoutComponent);
export default FuturesTabLayout;

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContent: {
    paddingBottom: theme.spacing.p16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p3,
  },
  title: {
    color: theme.colors.label,
  },
  backButton: {
    width: theme.sizes.avatarMd,
    height: theme.sizes.avatarMd,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radii.full,
  },
  section: {
    paddingHorizontal: theme.spacing.p4,
    marginTop: theme.spacing.p3,
    gap: theme.spacing.p2,
  },
  sectionLabel: {
    color: theme.colors.secondaryLabel,
  },
  sectionTitle: {
    color: theme.colors.headingSecondary,
    marginBottom: theme.spacing.p2,
  },
  indexRef: {
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p2,
    gap: theme.spacing.p1,
  },
  indexSymbol: {
    color: theme.colors.secondaryLabel,
  },
  indexPriceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: theme.spacing.p2,
  },
  indexPrice: {
    color: theme.colors.label,
    fontFamily: theme.fontFamily.mono,
  },
  positionsList: {
    gap: theme.spacing.p3,
  },
  bottomSpacer: {
    height: theme.spacing.p16,
  },
}));
