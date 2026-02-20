// src/components/composites/RewardConfirmationLayout.tsx
// Tier 1 Composite - Reward confirmation modal for Learn & Earn

import { memo } from 'react';
import { View, Pressable } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Text } from '../primitives';

import { Button } from '../primitives/Button';
import { Icon } from '../primitives/Icon';
import { Badge } from '../primitives/Badge';
import { useUnistyles } from 'react-native-unistyles';

export interface RewardConfirmationLayoutProps {
  visible: boolean;
  moduleTitle: string;
  rewardAmount: number;
  newBalance?: number;
  onDismiss: () => void;
  onViewModules: () => void;
}

function RewardConfirmationLayoutComponent({
  visible,
  moduleTitle,
  rewardAmount,
  newBalance,
  onDismiss,
  onViewModules,
}: RewardConfirmationLayoutProps): React.JSX.Element | null {
  const { theme } = useUnistyles();

  if (!visible) return null;

  return (
    <Pressable
      style={styles.overlay}
      onPress={onDismiss}
      accessibilityRole="button"
      accessibilityLabel="Dismiss reward confirmation"
    >
      <Pressable
        style={styles.backdrop}
        onPress={(e) => e.stopPropagation()}
        accessibilityRole="none"
        accessibilityLabel="Reward confirmation dialog"
      >
        <View style={styles.modal}>
          {/* Success Icon */}
          <View style={styles.iconContainer}>
            <Icon name="trophy" size={48} color={theme.colors.gain} />
          </View>

          {/* Title */}
          <Text variant="title2" style={styles.title}>
            Congratulations!
          </Text>

          {/* Message */}
          <Text variant="body" style={styles.message}>
            You've completed{' '}
            <Text variant="body" style={styles.highlight}>
              {moduleTitle}
            </Text>
          </Text>
          <Text variant="caption1" style={styles.subtext}>
            and earned trading credits
          </Text>

          {/* Reward Badge */}
          <View style={styles.rewardContainer}>
            <Badge variant="gain" style={styles.rewardBadge}>
              <Text variant="title3" style={styles.rewardAmount}>
                +€{rewardAmount.toFixed(0)}
              </Text>
            </Badge>
          </View>

          {/* New Balance */}
          {newBalance !== undefined && (
            <View style={styles.balanceContainer}>
              <Text variant="caption1" style={styles.balanceLabel}>
                Your new balance
              </Text>
              <Text variant="title3" style={styles.balanceAmount}>
                €{newBalance.toFixed(2)}
              </Text>
            </View>
          )}

          {/* Actions */}
          <View style={styles.actions}>
            <Button variant="outline" size="lg" style={styles.button} onPress={onDismiss}>
              <Text variant="headline">Close</Text>
            </Button>
            <Button variant="filled" size="lg" style={styles.button} onPress={onViewModules}>
              <Text variant="headline">View All Modules</Text>
            </Button>
          </View>
        </View>
      </Pressable>
    </Pressable>
  );
}

RewardConfirmationLayoutComponent.displayName = 'RewardConfirmationLayout';
export const RewardConfirmationLayout = memo(RewardConfirmationLayoutComponent);

const styles = StyleSheet.create((theme) => ({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: theme.colors.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.p6,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  modal: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: theme.colors.secondaryBackground,
    borderRadius: theme.radii.xl,
    padding: theme.spacing.p6,
    gap: theme.spacing.p4,
    alignItems: 'center',
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.gainTint,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    ...theme.typography.title2,
    color: theme.colors.label,
    textAlign: 'center',
  },
  message: {
    ...theme.typography.body,
    color: theme.colors.label,
    textAlign: 'center',
  },
  highlight: {
    ...theme.typography.bodySemiBold,
    color: theme.colors.gain,
  },
  subtext: {
    ...theme.typography.caption1,
    color: theme.colors.secondaryLabel,
    textAlign: 'center',
  },
  rewardContainer: {
    paddingVertical: theme.spacing.p3,
  },
  rewardBadge: {
    paddingHorizontal: theme.spacing.p6,
    paddingVertical: theme.spacing.p4,
  },
  rewardAmount: {
    ...theme.typography.title3Bold,
    color: theme.colors.secondaryBackground,
    fontFamily: theme.fontFamily.mono,
  },
  balanceContainer: {
    width: '100%',
    alignItems: 'center',
    gap: theme.spacing.p1,
  },
  balanceLabel: {
    ...theme.typography.caption1,
    color: theme.colors.tertiaryLabel,
  },
  balanceAmount: {
    ...theme.typography.title3SemiBold,
    color: theme.colors.label,
    fontFamily: theme.fontFamily.mono,
  },
  actions: {
    flexDirection: 'row',
    width: '100%',
    gap: theme.spacing.p3,
  },
  button: {
    flex: 1,
  },
}));
