// src/components/composites/PriceAlertCard.tsx
// Tier 1 Composite — Price alert card with toggle and delete

import React, { memo, useCallback, useMemo } from 'react';
import { View, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard, Badge } from '../primitives';

// ── Types ───────────────────────────────────────────────────────────────────

export interface PriceAlert {
  id: string;
  symbol: string;
  targetPrice: number;
  direction: 'above' | 'below';
  currentPrice: number;
  active: boolean;
  triggered: boolean;
  createdAt: string;
}

export interface PriceAlertCardProps {
  alert: PriceAlert;
  onDelete?: (id: string) => void;
  onToggle?: (id: string, active: boolean) => void;
  style?: ViewStyle;
}

// ── Component ───────────────────────────────────────────────────────────────

function PriceAlertCardComponent({
  alert,
  onDelete,
  onToggle,
  style,
}: PriceAlertCardProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const handleDelete = useCallback(() => {
    onDelete?.(alert.id);
  }, [onDelete, alert.id]);

  const handleToggle = useCallback(() => {
    onToggle?.(alert.id, !alert.active);
  }, [onToggle, alert.id, alert.active]);

  const directionIcon = alert.direction === 'above' ? 'arrow-up' : 'arrow-down';
  const directionColor = alert.direction === 'above' ? theme.colors.gain : theme.colors.loss;

  const statusBadge = useMemo(() => {
    if (alert.triggered) return { variant: 'gain' as const, label: 'Triggered' };
    if (alert.active) return { variant: 'accent' as const, label: 'Active' };
    return { variant: 'neutral' as const, label: 'Paused' };
  }, [alert.triggered, alert.active]);

  const priceDiff = useMemo(() => {
    const diff = alert.targetPrice - alert.currentPrice;
    const pct = ((diff / alert.currentPrice) * 100).toFixed(2);
    const prefix = diff >= 0 ? '+' : '';
    return `${prefix}${pct}%`;
  }, [alert.targetPrice, alert.currentPrice]);

  return (
    <GlassCard style={style}>
      <View style={styles.inner}>
        {/* Top row: symbol + direction + target */}
        <View style={styles.topRow}>
          <View style={styles.symbolRow}>
            <Text variant="title2" style={styles.symbol}>
              {alert.symbol}
            </Text>
            <Ionicons name={directionIcon} size={18} color={directionColor} />
          </View>
          <Text variant="title2" style={styles.targetPrice}>
            €{alert.targetPrice.toFixed(2)}
          </Text>
        </View>

        {/* Price comparison */}
        <View style={styles.priceRow}>
          <Text variant="caption1" style={styles.priceLabel}>
            Current: €{alert.currentPrice.toFixed(2)}
          </Text>
          <Text
            variant="caption1"
            style={{
              color: alert.targetPrice >= alert.currentPrice
                ? theme.colors.gain
                : theme.colors.loss,
            }}
          >
            {priceDiff}
          </Text>
        </View>

        {/* Bottom row: badge + actions */}
        <View style={styles.bottomRow}>
          <Badge variant={statusBadge.variant}>{statusBadge.label}</Badge>

          <View style={styles.actions}>
            <Pressable
              onPress={handleToggle}
              style={styles.actionButton}
              accessibilityLabel={alert.active ? `Pause alert for ${alert.symbol}` : `Activate alert for ${alert.symbol}`}
              accessibilityRole="button"
            >
              <Ionicons
                name={alert.active ? 'pause-circle-outline' : 'play-circle-outline'}
                size={24}
                color={theme.colors.secondaryLabel}
              />
            </Pressable>
            <Pressable
              onPress={handleDelete}
              style={styles.actionButton}
              accessibilityLabel={`Delete alert for ${alert.symbol}`}
              accessibilityRole="button"
            >
              <Ionicons name="trash-outline" size={22} color={theme.colors.loss} />
            </Pressable>
          </View>
        </View>
      </View>
    </GlassCard>
  );
}

PriceAlertCardComponent.displayName = 'PriceAlertCard';

export const PriceAlertCard = memo(PriceAlertCardComponent);

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  inner: {
    gap: theme.spacing.p3,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  symbolRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  symbol: {
    color: theme.colors.label,
    fontFamily: theme.fontFamily.bold,
  },
  targetPrice: {
    color: theme.colors.label,
    fontFamily: theme.fontFamily.bold,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceLabel: {
    color: theme.colors.secondaryLabel,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: theme.spacing.p2,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.separator,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  actionButton: {
    width: theme.sizes.avatarMd,
    height: theme.sizes.avatarMd,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radii.full,
  },
}));
