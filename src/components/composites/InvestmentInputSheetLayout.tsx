// src/components/composites/InvestmentInputSheetLayout.tsx
// Tier 1 Composite - Investment bottom sheet with amount input, pills, and allocation preview

import React, { memo, useState, useCallback, useMemo } from 'react';
import { View, Pressable, TextInput } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '../primitives';
import type { AssetWeight } from './PortfolioCard';

// ── Props ────────────────────────────────────────────────────────────

export interface InvestmentInputSheetLayoutProps {
  portfolioName: string;
  minInvestment: number;
  assets: AssetWeight[];
  visible: boolean;
  onClose: () => void;
  onInvest: (amount: number) => void;
}

interface AllocationItem {
  symbol: string;
  name: string;
  projected: number;
  weight: number;
}

// ── Constants ────────────────────────────────────────────────────────

const QUICK_AMOUNTS = [10, 50, 100, 250, 500] as const;

// ── Component ────────────────────────────────────────────────────────

function InvestmentInputSheetLayoutComponent({
  portfolioName,
  minInvestment,
  assets,
  visible,
  onClose,
  onInvest,
}: InvestmentInputSheetLayoutProps): React.JSX.Element | null {
  const { theme } = useUnistyles();
  const [amount, setAmount] = useState('');

  const numericAmount = useMemo(() => parseFloat(amount) || 0, [amount]);
  const isValid = numericAmount >= minInvestment;

  const handleAmountChange = useCallback((text: string) => {
    // Only allow digits and one decimal
    const cleaned = text.replace(/[^0-9.]/g, '');
    const parts = cleaned.split('.');
    if (parts.length > 2) return;
    setAmount(cleaned);
  }, []);

  const handleQuickAmount = useCallback((value: number) => {
    setAmount(String(value));
  }, []);

  const handleInvest = useCallback(() => {
    if (isValid) {
      onInvest(numericAmount);
      setAmount('');
    }
  }, [isValid, numericAmount, onInvest]);

  const handleClose = useCallback(() => {
    setAmount('');
    onClose();
  }, [onClose]);

  const allocations = useMemo<AllocationItem[]>(() => {
    if (numericAmount <= 0) return [];
    return assets.map((a) => ({
      symbol: a.symbol,
      name: a.name,
      projected: (numericAmount * a.weight) / 100,
      weight: a.weight,
    }));
  }, [numericAmount, assets]);

  const renderAllocationItem = useCallback(
    ({ item: a }: { item: AllocationItem }) => (
      <View style={styles.allocRow}>
        <Text variant="caption1" style={styles.allocSymbol}>
          {a.symbol}
        </Text>
        <Text variant="caption2" style={styles.allocWeight}>
          {a.weight}%
        </Text>
        <Text variant="caption1" style={styles.allocAmount}>
          €{a.projected.toFixed(2)}
        </Text>
      </View>
    ),
    [],
  );

  const keyExtractorAllocation = useCallback((item: AllocationItem) => item.symbol, []);

  const ListHeader = useCallback(
    () => (
      <>
        {/* Amount input */}
        <View style={styles.inputRow}>
          <Text variant="title1" style={styles.eurSign}>
            €
          </Text>
          <TextInput
            style={[styles.amountInput, { color: theme.colors.label }]}
            value={amount}
            onChangeText={handleAmountChange}
            placeholder="0"
            placeholderTextColor={theme.colors.quaternaryLabel}
            keyboardType="decimal-pad"
            accessibilityLabel="Investment amount"
          />
        </View>

        {/* Quick pills */}
        <View style={styles.pillsRow}>
          {QUICK_AMOUNTS.map((v) => (
            <Pressable
              key={v}
              style={[styles.pill, numericAmount === v && styles.pillActive]}
              onPress={() => handleQuickAmount(v)}
              accessibilityLabel={`Set amount to ${v} euros`}
              accessibilityRole="button"
            >
              <Text
                variant="caption1"
                style={numericAmount === v ? styles.pillTextActive : styles.pillText}
              >
                €{v}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* Min label */}
        <Text variant="caption2" style={styles.minLabel}>
          Minimum investment: €{minInvestment}
        </Text>

        {/* Allocation section title */}
        {allocations.length > 0 && (
          <View style={styles.allocSection}>
            <Text variant="headline" style={styles.allocTitle}>
              Allocation Preview
            </Text>
          </View>
        )}
      </>
    ),
    [
      theme.colors.label,
      theme.colors.quaternaryLabel,
      amount,
      handleAmountChange,
      numericAmount,
      handleQuickAmount,
      minInvestment,
      allocations.length,
    ],
  );

  if (!visible) return null;

  return (
    <Pressable
      style={styles.overlay}
      onPress={handleClose}
      accessibilityLabel="Close investment sheet"
      accessibilityRole="button"
    >
      <Pressable style={styles.sheet} onPress={(e) => e.stopPropagation()}>
        {/* Handle */}
        <View style={styles.handle} />

        {/* Header */}
        <View style={styles.header}>
          <Text variant="title3" style={styles.headerTitle}>
            Invest in {portfolioName}
          </Text>
          <Pressable
            onPress={handleClose}
            accessibilityLabel="Close"
            accessibilityRole="button"
            style={styles.closeBtn}
          >
            <Ionicons name="close" size={22} color={theme.colors.tertiaryLabel} />
          </Pressable>
        </View>

        <View style={styles.allocListContainer}>
          <FlashList
            data={allocations}
            renderItem={renderAllocationItem}
            keyExtractor={keyExtractorAllocation}
            ListHeaderComponent={ListHeader}
            showsVerticalScrollIndicator={false}
          />
        </View>

        {/* CTA */}
        <Pressable
          style={[styles.cta, !isValid && styles.ctaDisabled]}
          onPress={handleInvest}
          disabled={!isValid}
          accessibilityLabel={
            isValid ? `Invest ${numericAmount} euros` : 'Enter a valid amount to invest'
          }
          accessibilityRole="button"
        >
          <Text variant="headline" style={styles.ctaText}>
            {isValid ? `Invest €${numericAmount.toFixed(2)}` : 'Invest'}
          </Text>
        </Pressable>
      </Pressable>
    </Pressable>
  );
}

InvestmentInputSheetLayoutComponent.displayName = 'InvestmentInputSheetLayout';

export const InvestmentInputSheetLayout = memo(InvestmentInputSheetLayoutComponent);
export default InvestmentInputSheetLayout;

// ── Styles ───────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: theme.colors.overlay,
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: theme.colors.secondaryBackground,
    borderTopLeftRadius: theme.radii.xl,
    borderTopRightRadius: theme.radii.xl,
    padding: theme.spacing.p5,
    paddingBottom: theme.spacing.p8,
    maxHeight: '85%',
    gap: theme.spacing.p4,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.separator,
    alignSelf: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    color: theme.colors.label,
    flex: 1,
  },
  closeBtn: {
    padding: theme.spacing.p2,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
    paddingVertical: theme.spacing.p4,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.separator,
  },
  eurSign: {
    color: theme.colors.tertiaryLabel,
  },
  amountInput: {
    flex: 1,
    ...theme.typography.display,
    padding: 0,
  },
  pillsRow: {
    flexDirection: 'row',
    gap: theme.spacing.p2,
    paddingTop: theme.spacing.p4,
  },
  pill: {
    paddingHorizontal: theme.spacing.p3,
    paddingVertical: theme.spacing.p2,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.tertiaryBackground,
  },
  pillActive: {
    backgroundColor: theme.colors.accent,
  },
  pillText: {
    color: theme.colors.secondaryLabel,
  },
  pillTextActive: {
    color: theme.colors.accentButtonText,
  },
  minLabel: {
    color: theme.colors.tertiaryLabel,
    paddingTop: theme.spacing.p2,
  },
  allocListContainer: {
    flex: 1,
  },
  allocSection: {
    gap: theme.spacing.p2,
    paddingTop: theme.spacing.p4,
  },
  allocTitle: {
    color: theme.colors.label,
  },
  allocRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
    paddingVertical: theme.spacing.p1,
  },
  allocSymbol: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.label,
    width: 60,
  },
  allocWeight: {
    color: theme.colors.tertiaryLabel,
    width: 40,
  },
  allocAmount: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.accent,
    marginLeft: 'auto',
  },
  cta: {
    backgroundColor: theme.colors.accent,
    paddingVertical: theme.spacing.p4,
    borderRadius: theme.radii.lg,
    alignItems: 'center',
    marginTop: theme.spacing.p3,
  },
  ctaDisabled: {
    opacity: 0.4,
  },
  ctaText: {
    ...theme.typography.headlineBold,
    color: theme.colors.accentButtonText,
  },
}));
