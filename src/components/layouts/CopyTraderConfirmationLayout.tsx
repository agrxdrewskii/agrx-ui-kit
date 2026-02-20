// src/components/layouts/CopyTraderConfirmationLayout.tsx
// Tier 2 Layout - Copy trader confirmation bottom sheet

import React, { memo, useCallback } from 'react';
import { View, ScrollView, Pressable } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard, Badge, Button } from '../primitives';
import { AllocationInput } from '../composites/AllocationInput';
import type { LeaderData } from '../composites/LeaderboardItem';

export interface CopyTraderConfirmationLayoutProps {
  leader: LeaderData;
  allocation: number;
  stopLoss: number;
  maxAllocation: number;
  onAllocationChange: (amount: number) => void;
  onStopLossChange: (percent: number) => void;
  onConfirm: () => void;
  onCancel: () => void;
}

function CopyTraderConfirmationLayoutComponent({
  leader,
  allocation,
  stopLoss,
  maxAllocation,
  onAllocationChange,
  onStopLossChange,
  onConfirm,
  onCancel,
}: CopyTraderConfirmationLayoutProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const handleConfirm = useCallback(() => {
    onConfirm();
  }, [onConfirm]);

  const handleCancel = useCallback(() => {
    onCancel();
  }, [onCancel]);

  const riskVariant = leader.riskScore <= 3 ? 'gain' as const
    : leader.riskScore <= 6 ? 'warn' as const
    : 'loss' as const;

  const riskLabel = leader.riskScore <= 3 ? 'Low'
    : leader.riskScore <= 6 ? 'Med'
    : 'High';

  const returnSign = leader.return30d >= 0 ? '+' : '−';
  const returnColor = leader.return30d >= 0 ? theme.colors.gain : theme.colors.loss;
  const avatarInitial = leader.username.charAt(0).toUpperCase();

  return (
    <View style={styles.overlay}>
      <Pressable
        style={styles.backdrop}
        onPress={handleCancel}
        accessibilityLabel="Close confirmation sheet"
        accessibilityRole="button"
      />
      <View style={styles.sheet}>
        {/* Handle */}
        <View style={styles.handle} />

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Leader Summary */}
          <GlassCard style={styles.leaderSummary}>
            <View style={styles.leaderRow}>
              <View style={[styles.avatar, { backgroundColor: theme.colors.accentTint }]}>
                <Text variant="headline" style={{ color: theme.colors.accent }}>
                  {avatarInitial}
                </Text>
              </View>
              <View style={styles.leaderInfo}>
                <Text variant="headline" style={styles.leaderName}>
                  {leader.username}
                </Text>
                <View style={styles.leaderMeta}>
                  <Badge variant={riskVariant}>
                    {riskLabel}
                  </Badge>
                  <Text variant="caption2" style={styles.riskScore}>
                    {leader.riskScore}/10
                  </Text>
                </View>
              </View>
              <Text variant="title3Bold" style={{ color: returnColor, fontFamily: theme.fontFamily.mono }}>
                {returnSign}{Math.abs(leader.return30d).toFixed(1)}%
              </Text>
            </View>
          </GlassCard>

          {/* Allocation Input */}
          <AllocationInput
            allocation={allocation}
            stopLoss={stopLoss}
            maxAllocation={maxAllocation}
            onAllocationChange={onAllocationChange}
            onStopLossChange={onStopLossChange}
          />

          {/* Risk Warning */}
          <GlassCard style={styles.warningCard}>
            <Ionicons name="warning-outline" size={20} color={theme.colors.warn} />
            <Text variant="caption1" style={styles.warningTitle}>
              Risk Warning
            </Text>
            <Text variant="caption2" style={styles.warningText}>
              Copy trading involves risk. Past performance does not guarantee future results.
            </Text>
          </GlassCard>

          {/* How it Works */}
          <GlassCard>
            <Text variant="headline" style={styles.howTitle}>
              How it Works
            </Text>
            <View style={styles.steps}>
              <View style={styles.stepRow}>
                <View style={styles.stepNumber}>
                  <Text variant="caption1" style={styles.stepNumberText}>1</Text>
                </View>
                <Text variant="caption1" style={styles.stepText}>
                  Your allocation replicates the leader's trades proportionally
                </Text>
              </View>
              <View style={styles.stepRow}>
                <View style={styles.stepNumber}>
                  <Text variant="caption1" style={styles.stepNumberText}>2</Text>
                </View>
                <Text variant="caption1" style={styles.stepText}>
                  Stop-loss triggers automatically if losses reach your threshold
                </Text>
              </View>
              <View style={styles.stepRow}>
                <View style={styles.stepNumber}>
                  <Text variant="caption1" style={styles.stepNumberText}>3</Text>
                </View>
                <Text variant="caption1" style={styles.stepText}>
                  You can stop copying at any time from your portfolio
                </Text>
              </View>
            </View>
          </GlassCard>

          {/* Action Buttons */}
          <View style={styles.actions}>
            <Button
              variant="filled"
              size="lg"
              onPress={handleConfirm}
              style={styles.actionButton}
            >
              Start Copying
            </Button>
            <Button
              variant="ghost"
              size="lg"
              onPress={handleCancel}
              style={styles.actionButton}
            >
              Cancel
            </Button>
          </View>
        </ScrollView>
      </View>
    </View>
  );
}

CopyTraderConfirmationLayoutComponent.displayName = 'CopyTraderConfirmationLayout';

export default memo(CopyTraderConfirmationLayoutComponent);
export { CopyTraderConfirmationLayoutComponent as CopyTraderConfirmationLayout };

const styles = StyleSheet.create((theme) => ({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'flex-end',
    zIndex: 100,
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: theme.colors.overlay,
  },
  sheet: {
    backgroundColor: theme.colors.background,
    borderTopLeftRadius: theme.radii.lg,
    borderTopRightRadius: theme.radii.lg,
    maxHeight: '85%',
  },
  handle: {
    width: 36,
    height: 4,
    backgroundColor: theme.colors.separator,
    borderRadius: theme.radii.full,
    alignSelf: 'center',
    marginTop: theme.spacing.p3,
    marginBottom: theme.spacing.p2,
  },
  scrollContent: {
    padding: theme.spacing.cardPadding,
    gap: theme.spacing.p4,
    paddingBottom: theme.spacing.p6,
  },
  leaderSummary: {
    // default padding
  },
  leaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: theme.radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  leaderInfo: {
    flex: 1,
    gap: theme.spacing.p1,
  },
  leaderName: {
    color: theme.colors.label,
  },
  leaderMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  riskScore: {
    color: theme.colors.tertiaryLabel,
    fontFamily: theme.fontFamily.mono,
  },
  warningCard: {
    gap: theme.spacing.p2,
  },
  warningTitle: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.warn,
  },
  warningText: {
    color: theme.colors.secondaryLabel,
    lineHeight: 18,
  },
  howTitle: {
    color: theme.colors.label,
    marginBottom: theme.spacing.p3,
  },
  steps: {
    gap: theme.spacing.p3,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: theme.spacing.p3,
  },
  stepNumber: {
    width: theme.sizes.iconLg,
    height: theme.sizes.iconLg,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.accentTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNumberText: {
    ...theme.typography.caption1Bold,
    color: theme.colors.accent,
  },
  stepText: {
    flex: 1,
    color: theme.colors.secondaryLabel,
    lineHeight: 20,
  },
  actions: {
    gap: theme.spacing.p3,
  },
  actionButton: {
    width: '100%',
  },
}));
