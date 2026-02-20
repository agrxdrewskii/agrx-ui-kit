// src/components/composites/CopiedPositionItem.tsx
// Tier 1 Composite - Copied leader card in copy trading portfolio

import React, { memo, useCallback } from 'react';
import { View, Pressable } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text, GlassCard, Badge } from '../primitives';

export interface CopiedPosition {
  leaderId: string;
  leaderUsername: string;
  leaderAvatarUrl?: string;
  allocatedAmount: number;
  currentValue: number;
  pnl: number;
  pnlPercent: number;
  stopLossPercent: number;
  isActive: boolean;
}

export interface CopiedPositionItemProps {
  position: CopiedPosition;
  onStopCopying?: (leaderId: string) => void;
  onPress?: (leaderId: string) => void;
}

function CopiedPositionItemComponent({
  position,
  onStopCopying,
  onPress,
}: CopiedPositionItemProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const handlePress = useCallback(() => {
    onPress?.(position.leaderId);
  }, [onPress, position.leaderId]);

  const handleStopCopying = useCallback(() => {
    onStopCopying?.(position.leaderId);
  }, [onStopCopying, position.leaderId]);

  const pnlColor = position.pnl >= 0 ? theme.colors.gain : theme.colors.loss;
  const pnlSign = position.pnl >= 0 ? '+' : '−';
  const avatarInitial = position.leaderUsername.charAt(0).toUpperCase();

  return (
    <Pressable
      onPress={handlePress}
      accessibilityLabel={`View copied position for ${position.leaderUsername}`}
      accessibilityRole="button"
    >
      <GlassCard style={styles.card}>
        {/* Top row: avatar + info + P&L */}
        <View style={styles.topRow}>
          <View style={[styles.avatar, { backgroundColor: theme.colors.accentTint }]}>
            <Text variant="headline" style={{ color: theme.colors.accent }}>
              {avatarInitial}
            </Text>
          </View>

          <View style={styles.info}>
            <Text variant="headline" style={styles.username}>
              {position.leaderUsername}
            </Text>
            <View style={styles.valuesRow}>
              <Text variant="caption2" style={styles.valueLabel}>
                Allocated: €{position.allocatedAmount.toFixed(2)}
              </Text>
              <Text variant="caption2" style={styles.valueLabel}>
                Current: €{position.currentValue.toFixed(2)}
              </Text>
            </View>
          </View>

          <View style={styles.pnlCol}>
            <Text
              variant="title3Bold"
              style={{ color: pnlColor, fontFamily: theme.fontFamily.mono }}
            >
              {pnlSign}€{Math.abs(position.pnl).toFixed(2)}
            </Text>
            <Badge variant={position.pnl >= 0 ? 'gain' : 'loss'} mono>
              {pnlSign}
              {Math.abs(position.pnlPercent).toFixed(1)}%
            </Badge>
          </View>
        </View>

        {/* Bottom row: stop-loss + stop button */}
        <View style={styles.bottomRow}>
          <View style={styles.stopLossInfo}>
            <View style={styles.stopLossDot} />
            <Text variant="caption2" style={styles.stopLossText}>
              Stop-Loss: {position.stopLossPercent}%
            </Text>
          </View>

          {position.isActive && onStopCopying && (
            <Pressable
              onPress={handleStopCopying}
              accessibilityLabel={`Stop copying ${position.leaderUsername}`}
              accessibilityRole="button"
              style={styles.stopButton}
            >
              <Text variant="caption1" style={styles.stopButtonText}>
                Stop Copying
              </Text>
            </Pressable>
          )}
        </View>
      </GlassCard>
    </Pressable>
  );
}

CopiedPositionItemComponent.displayName = 'CopiedPositionItem';

export default memo(CopiedPositionItemComponent);
export { CopiedPositionItemComponent as CopiedPositionItem };

const styles = StyleSheet.create((theme) => ({
  card: {
    marginBottom: theme.spacing.p2,
    gap: theme.spacing.p3,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
  },
  avatar: {
    width: theme.sizes.avatarMd,
    height: theme.sizes.avatarMd,
    borderRadius: theme.radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
    gap: theme.spacing.p1,
  },
  username: {
    color: theme.colors.label,
  },
  valuesRow: {
    flexDirection: 'row',
    gap: theme.spacing.p3,
  },
  valueLabel: {
    color: theme.colors.tertiaryLabel,
    fontFamily: theme.fontFamily.mono,
  },
  pnlCol: {
    alignItems: 'flex-end',
    gap: theme.spacing.p1,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.separator,
    paddingTop: theme.spacing.p3,
  },
  stopLossInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  stopLossDot: {
    width: theme.sizes.statusDot,
    height: theme.sizes.statusDot,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.warn,
  },
  stopLossText: {
    color: theme.colors.secondaryLabel,
    fontFamily: theme.fontFamily.mono,
  },
  stopButton: {
    paddingHorizontal: theme.spacing.p3,
    paddingVertical: theme.spacing.p1,
    borderRadius: theme.radii.md,
    backgroundColor: theme.colors.lossSoft,
  },
  stopButtonText: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.loss,
  },
}));
