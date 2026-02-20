// src/components/layouts/OptionsTabLayout.tsx
// Tier 2 Layout — Full options screen layout

import React, { memo, useState, useCallback } from 'react';
import { View, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text, IconButton, Badge } from '../primitives';
import { OptionsChainLayout } from './OptionsChainLayout';
import type { OptionContract } from '../composites/OptionsChainRow';

export interface OptionsTabLayoutProps {
  symbol: string;
  currentPrice: number;
  changePercent: number;
  strikes: number[];
  calls: Record<number, OptionContract>;
  puts: Record<number, OptionContract>;
  expirations: string[];
  onBack?: () => void;
}

function OptionsTabLayoutComponent({
  symbol,
  currentPrice,
  changePercent,
  strikes,
  calls,
  puts,
  expirations,
  onBack,
}: OptionsTabLayoutProps): React.JSX.Element {
  const insets = useSafeAreaInsets();
  const { theme } = useUnistyles();

  const [selectedExpiration, setSelectedExpiration] = useState(
    expirations[0] ?? '',
  );
  const [showGreeks, setShowGreeks] = useState(false);
  const [selectedContract, setSelectedContract] = useState<
    OptionContract | undefined
  >(undefined);

  const handleBack = useCallback(() => {
    onBack?.();
  }, [onBack]);

  const handleToggleGreeks = useCallback(() => {
    setShowGreeks((prev) => !prev);
  }, []);

  const handleExpirationChange = useCallback((exp: string) => {
    setSelectedExpiration(exp);
    setSelectedContract(undefined);
  }, []);

  const handleContractPress = useCallback((contract: OptionContract) => {
    setSelectedContract((prev) =>
      prev?.id === contract.id ? undefined : contract,
    );
  }, []);

  const isPositive = changePercent >= 0;

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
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
        <View style={styles.headerLeft}>
          <Text variant="title2" style={styles.title}>Options</Text>
        </View>
        <IconButton
          name={showGreeks ? 'analytics' : 'analytics-outline'}
          onPress={handleToggleGreeks}
        />
      </View>

      {/* Index price display */}
      <View style={styles.priceRow}>
        <Text variant="headline" style={styles.symbol}>{symbol}</Text>
        <Text variant="title3" style={styles.price}>
          {currentPrice.toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </Text>
        <Badge variant={isPositive ? 'gain' : 'loss'} mono>
          {isPositive ? '+' : '−'}{Math.abs(changePercent).toFixed(2)}%
        </Badge>
      </View>

      {/* Chain layout */}
      <OptionsChainLayout
        symbol={symbol}
        currentPrice={currentPrice}
        strikes={strikes}
        calls={calls}
        puts={puts}
        expirations={expirations}
        selectedExpiration={selectedExpiration}
        showGreeks={showGreeks}
        onExpirationChange={handleExpirationChange}
        onContractPress={handleContractPress}
        selectedContract={selectedContract}
      />
    </View>
  );
}

OptionsTabLayoutComponent.displayName = 'OptionsTabLayout';
export const OptionsTabLayout = memo(OptionsTabLayoutComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p2,
  },
  headerLeft: {
    flex: 1,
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
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
    paddingHorizontal: theme.spacing.p4,
    paddingBottom: theme.spacing.p3,
  },
  symbol: {
    color: theme.colors.secondaryLabel,
  },
  price: {
    color: theme.colors.label,
    ...theme.typography.title3SemiBold,
    fontFamily: theme.fontFamily.mono,
  },
}));
