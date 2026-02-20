// src/components/composites/AllocationInput.tsx
// Tier 1 Composite - Allocation amount and stop-loss input for copy trading

import React, { memo, useCallback, useMemo } from 'react';
import { View, Pressable, TextInput } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text, GlassCard } from '../primitives';

export interface AllocationInputProps {
  allocation: number;
  stopLoss: number;
  maxAllocation: number;
  onAllocationChange: (amount: number) => void;
  onStopLossChange: (percent: number) => void;
}

const QUICK_AMOUNTS = [100, 250, 500, 1000] as const;
const STOP_LOSS_OPTIONS = [5, 10, 15, 20, 25] as const;

function AllocationInputComponent({
  allocation,
  stopLoss,
  maxAllocation,
  onAllocationChange,
  onStopLossChange,
}: AllocationInputProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const handleTextChange = useCallback(
    (text: string) => {
      const parsed = parseFloat(text) || 0;
      const clamped = Math.min(parsed, maxAllocation);
      onAllocationChange(clamped);
    },
    [onAllocationChange, maxAllocation],
  );

  const handleQuickAmount = useCallback(
    (amount: number) => {
      onAllocationChange(Math.min(amount, maxAllocation));
    },
    [onAllocationChange, maxAllocation],
  );

  const handleStopLoss = useCallback(
    (percent: number) => {
      onStopLossChange(percent);
    },
    [onStopLossChange],
  );

  const maxLoss = useMemo(() => {
    return ((allocation * stopLoss) / 100).toFixed(2);
  }, [allocation, stopLoss]);

  return (
    <GlassCard>
      {/* Allocation Amount Section */}
      <View style={styles.section}>
        <Text variant="headline" style={styles.sectionTitle}>
          Allocation Amount
        </Text>
        <View style={styles.inputRow}>
          <Text variant="title3" style={styles.currency}>
            €
          </Text>
          <TextInput
            value={allocation > 0 ? allocation.toString() : ''}
            onChangeText={handleTextChange}
            placeholder="0"
            placeholderTextColor={theme.colors.tertiaryLabel}
            keyboardType="decimal-pad"
            style={[styles.textInput, { color: theme.colors.label }]}
            accessibilityLabel="Allocation amount in euros"
          />
        </View>
        <View style={styles.pills}>
          {QUICK_AMOUNTS.map((amount) => (
            <Pressable
              key={`amt-${amount}`}
              onPress={() => handleQuickAmount(amount)}
              accessibilityLabel={`Set allocation to ${amount} euros`}
              accessibilityRole="button"
              style={[
                styles.pill,
                allocation === amount && { backgroundColor: theme.colors.accentTintStrong },
              ]}
            >
              <Text
                variant="caption1"
                style={
                  allocation === amount
                    ? { ...theme.typography.caption1SemiBold, color: theme.colors.accent }
                    : styles.pillText
                }
              >
                €{amount}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      {/* Divider */}
      <View style={styles.divider} />

      {/* Stop-Loss Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text variant="headline" style={styles.sectionTitle}>
            Stop-Loss
          </Text>
          <View style={styles.percentBadge}>
            <Text
              variant="headline"
              style={{ color: theme.colors.warn, fontFamily: theme.fontFamily.mono }}
            >
              {stopLoss}%
            </Text>
          </View>
        </View>
        <View style={styles.pills}>
          {STOP_LOSS_OPTIONS.map((pct) => (
            <Pressable
              key={`sl-${pct}`}
              onPress={() => handleStopLoss(pct)}
              accessibilityLabel={`Set stop-loss to ${pct} percent`}
              accessibilityRole="button"
              style={[styles.pill, stopLoss === pct && { backgroundColor: theme.colors.warnTint }]}
            >
              <Text
                variant="caption1"
                style={
                  stopLoss === pct
                    ? { ...theme.typography.caption1SemiBold, color: theme.colors.warn }
                    : styles.pillText
                }
              >
                {pct}%
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      {/* Max Loss Preview */}
      <View style={styles.maxLossRow}>
        <View style={styles.lossDot} />
        <Text variant="caption1" style={styles.maxLossText}>
          Max loss: €{maxLoss}
        </Text>
      </View>
    </GlassCard>
  );
}

AllocationInputComponent.displayName = 'AllocationInput';

export default memo(AllocationInputComponent);
export { AllocationInputComponent as AllocationInput };

const styles = StyleSheet.create((theme) => ({
  section: {
    gap: theme.spacing.p3,
  },
  sectionTitle: {
    color: theme.colors.headingSecondary,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  currency: {
    color: theme.colors.label,
    ...theme.typography.title3SemiBold,
    fontFamily: theme.fontFamily.mono,
  },
  textInput: {
    flex: 1,
    ...theme.typography.title2,
    fontFamily: theme.fontFamily.mono,
    padding: theme.spacing.p2,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.separator,
  },
  pills: {
    flexDirection: 'row',
    gap: theme.spacing.p2,
    flexWrap: 'wrap',
  },
  pill: {
    paddingHorizontal: theme.spacing.p3,
    paddingVertical: theme.spacing.p2,
    borderRadius: theme.radii.md,
    backgroundColor: theme.colors.tertiaryBackground,
  },
  pillText: {
    color: theme.colors.secondaryLabel,
  },
  percentBadge: {
    paddingHorizontal: theme.spacing.p2,
    paddingVertical: theme.spacing.p1,
    borderRadius: theme.radii.md,
    backgroundColor: theme.colors.warnSoft,
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.separator,
    marginVertical: theme.spacing.p4,
  },
  maxLossRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
    marginTop: theme.spacing.p3,
  },
  lossDot: {
    width: 8,
    height: 8,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.loss,
  },
  maxLossText: {
    color: theme.colors.loss,
    fontFamily: theme.fontFamily.mono,
  },
}));
