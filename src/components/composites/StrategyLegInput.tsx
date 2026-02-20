// src/components/composites/StrategyLegInput.tsx
// Tier 1 Composite — Single leg input row for multi-leg options strategies

import React, { memo, useCallback } from 'react';
import { View, Pressable, TextInput } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard } from '../primitives';

// ── Types ───────────────────────────────────────────────────────────────────

export type LegAction = 'buy' | 'sell';
export type LegType = 'call' | 'put';

export interface StrategyLeg {
  id: string;
  action: LegAction;
  type: LegType;
  strike: number;
  expiration: string;
  quantity: number;
  premium: number;
}

export interface StrategyLegInputProps {
  leg: StrategyLeg;
  index: number;
  onUpdate: (id: string, updates: Partial<StrategyLeg>) => void;
  onRemove: (id: string) => void;
  style?: ViewStyle;
}

// ── Helpers ─────────────────────────────────────────────────────────────────

function formatExpiration(iso: string): string {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  } catch {
    return iso;
  }
}

// ── Component ───────────────────────────────────────────────────────────────

function StrategyLegInputComponent({
  leg,
  index,
  onUpdate,
  onRemove,
  style,
}: StrategyLegInputProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const handleRemove = useCallback(() => {
    onRemove(leg.id);
  }, [onRemove, leg.id]);

  const handleActionToggle = useCallback(
    (action: LegAction) => {
      onUpdate(leg.id, { action });
    },
    [onUpdate, leg.id],
  );

  const handleTypeToggle = useCallback(
    (type: LegType) => {
      onUpdate(leg.id, { type });
    },
    [onUpdate, leg.id],
  );

  const handleStrikeChange = useCallback(
    (text: string) => {
      const value = parseFloat(text) || 0;
      onUpdate(leg.id, { strike: value });
    },
    [onUpdate, leg.id],
  );

  const handleQuantityDecrement = useCallback(() => {
    if (leg.quantity > 1) {
      onUpdate(leg.id, { quantity: leg.quantity - 1 });
    }
  }, [onUpdate, leg.id, leg.quantity]);

  const handleQuantityIncrement = useCallback(() => {
    onUpdate(leg.id, { quantity: leg.quantity + 1 });
  }, [onUpdate, leg.id, leg.quantity]);

  return (
    <GlassCard style={[styles.card, style]}>
      {/* Header: Leg #X + Remove */}
      <View style={styles.header}>
        <Text variant="headline" style={styles.legLabel}>
          Leg #{index + 1}
        </Text>
        <Pressable
          onPress={handleRemove}
          accessibilityLabel={`Remove leg ${index + 1}`}
          accessibilityRole="button"
          hitSlop={8}
        >
          <Ionicons
            name="close-circle"
            size={22}
            color={theme.colors.loss}
          />
        </Pressable>
      </View>

      {/* Row 1: Action toggle + Type toggle */}
      <View style={styles.toggleRow}>
        {/* Action: Buy / Sell */}
        <View style={styles.toggleGroup}>
          <Text variant="caption1" style={styles.fieldLabel}>
            Action
          </Text>
          <View style={styles.pillRow}>
            <Pressable
              onPress={() => handleActionToggle('buy')}
              style={[
                styles.pill,
                leg.action === 'buy' && styles.pillBuyActive,
              ]}
              accessibilityLabel="Buy"
              accessibilityRole="button"
            >
              <Text
                variant="caption1"
                style={
                  leg.action === 'buy'
                    ? styles.pillActiveText
                    : styles.pillInactiveText
                }
              >
                Buy
              </Text>
            </Pressable>
            <Pressable
              onPress={() => handleActionToggle('sell')}
              style={[
                styles.pill,
                leg.action === 'sell' && styles.pillSellActive,
              ]}
              accessibilityLabel="Sell"
              accessibilityRole="button"
            >
              <Text
                variant="caption1"
                style={
                  leg.action === 'sell'
                    ? styles.pillActiveText
                    : styles.pillInactiveText
                }
              >
                Sell
              </Text>
            </Pressable>
          </View>
        </View>

        {/* Type: Call / Put */}
        <View style={styles.toggleGroup}>
          <Text variant="caption1" style={styles.fieldLabel}>
            Type
          </Text>
          <View style={styles.pillRow}>
            <Pressable
              onPress={() => handleTypeToggle('call')}
              style={[
                styles.pill,
                leg.type === 'call' && styles.pillAccentActive,
              ]}
              accessibilityLabel="Call"
              accessibilityRole="button"
            >
              <Text
                variant="caption1"
                style={
                  leg.type === 'call'
                    ? styles.pillActiveText
                    : styles.pillInactiveText
                }
              >
                Call
              </Text>
            </Pressable>
            <Pressable
              onPress={() => handleTypeToggle('put')}
              style={[
                styles.pill,
                leg.type === 'put' && styles.pillAccentActive,
              ]}
              accessibilityLabel="Put"
              accessibilityRole="button"
            >
              <Text
                variant="caption1"
                style={
                  leg.type === 'put'
                    ? styles.pillActiveText
                    : styles.pillInactiveText
                }
              >
                Put
              </Text>
            </Pressable>
          </View>
        </View>
      </View>

      {/* Row 2: Strike price + Expiration */}
      <View style={styles.dataRow}>
        <View style={styles.fieldHalf}>
          <Text variant="caption1" style={styles.fieldLabel}>
            Strike Price
          </Text>
          <TextInput
            value={leg.strike > 0 ? leg.strike.toString() : ''}
            onChangeText={handleStrikeChange}
            placeholder="0.00"
            keyboardType="decimal-pad"
            style={styles.textInput(theme)}
            placeholderTextColor={theme.colors.tertiaryLabel}
            accessibilityLabel={`Strike price for leg ${index + 1}`}
          />
        </View>
        <View style={styles.fieldHalf}>
          <Text variant="caption1" style={styles.fieldLabel}>
            Expiration
          </Text>
          <View style={styles.expirationBox}>
            <Text variant="body" style={styles.expirationText}>
              {formatExpiration(leg.expiration)}
            </Text>
          </View>
        </View>
      </View>

      {/* Row 3: Quantity stepper + Premium */}
      <View style={styles.dataRow}>
        <View style={styles.fieldHalf}>
          <Text variant="caption1" style={styles.fieldLabel}>
            Quantity
          </Text>
          <View style={styles.stepperRow}>
            <Pressable
              onPress={handleQuantityDecrement}
              style={styles.stepperButton}
              accessibilityLabel={`Decrease quantity for leg ${index + 1}`}
              accessibilityRole="button"
            >
              <Ionicons
                name="remove"
                size={16}
                color={theme.colors.label}
              />
            </Pressable>
            <Text variant="title3" style={styles.stepperValue}>
              {leg.quantity}
            </Text>
            <Pressable
              onPress={handleQuantityIncrement}
              style={styles.stepperButton}
              accessibilityLabel={`Increase quantity for leg ${index + 1}`}
              accessibilityRole="button"
            >
              <Ionicons
                name="add"
                size={16}
                color={theme.colors.label}
              />
            </Pressable>
          </View>
        </View>
        <View style={styles.fieldHalf}>
          <Text variant="caption1" style={styles.fieldLabel}>
            Premium
          </Text>
          <Text variant="title3" style={styles.premiumValue}>
            €{leg.premium.toFixed(2)}
          </Text>
        </View>
      </View>
    </GlassCard>
  );
}

StrategyLegInputComponent.displayName = 'StrategyLegInput';

export default memo(StrategyLegInputComponent);

// Named export for barrel
export const StrategyLegInput = memo(StrategyLegInputComponent);
StrategyLegInput.displayName = 'StrategyLegInput';

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  card: {
    gap: theme.spacing.p3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  legLabel: {
    ...theme.typography.headlineBold,
    color: theme.colors.label,
  },
  toggleRow: {
    flexDirection: 'row',
    gap: theme.spacing.p4,
  },
  toggleGroup: {
    flex: 1,
    gap: theme.spacing.p1,
  },
  fieldLabel: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.tertiaryLabel,
  },
  pillRow: {
    flexDirection: 'row',
    gap: theme.spacing.p2,
  },
  pill: {
    flex: 1,
    paddingVertical: theme.spacing.p2,
    borderRadius: theme.radii.sm,
    backgroundColor: theme.colors.tertiaryBackground,
    alignItems: 'center',
  },
  pillBuyActive: {
    backgroundColor: theme.colors.gain,
  },
  pillSellActive: {
    backgroundColor: theme.colors.loss,
  },
  pillAccentActive: {
    backgroundColor: theme.colors.accent,
  },
  pillActiveText: {
    ...theme.typography.caption1Bold,
    color: theme.colors.accentButtonText,
  },
  pillInactiveText: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.secondaryLabel,
  },
  dataRow: {
    flexDirection: 'row',
    gap: theme.spacing.p4,
  },
  fieldHalf: {
    flex: 1,
    gap: theme.spacing.p1,
  },
  textInput: (t: typeof theme) => ({
    backgroundColor: t.colors.tertiaryBackground,
    borderRadius: t.radii.sm,
    paddingHorizontal: t.spacing.p3,
    paddingVertical: t.spacing.p2,
    color: t.colors.label,
    ...t.typography.subheadSemiBold,
    fontFamily: theme.fontFamily.mono,
  }),
  expirationBox: {
    backgroundColor: theme.colors.tertiaryBackground,
    borderRadius: theme.radii.sm,
    paddingHorizontal: theme.spacing.p3,
    paddingVertical: theme.spacing.p2,
    justifyContent: 'center',
  },
  expirationText: {
    color: theme.colors.label,
  },
  stepperRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
  },
  stepperButton: {
    width: theme.sizes.avatarSm,
    height: theme.sizes.avatarSm,
    borderRadius: theme.radii.sm,
    backgroundColor: theme.colors.tertiaryBackground,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepperValue: {
    color: theme.colors.label,
    ...theme.typography.title3Bold,
    fontFamily: theme.fontFamily.mono,
    minWidth: 24,
    textAlign: 'center',
  },
  premiumValue: {
    color: theme.colors.label,
    ...theme.typography.title3Bold,
    fontFamily: theme.fontFamily.mono,
    paddingVertical: theme.spacing.p2,
  },
}));
