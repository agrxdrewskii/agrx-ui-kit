// src/components/layouts/ShareSuccessModal.tsx
// Tier 2 Layout — Success overlay after sharing

import React, { memo, useCallback } from 'react';
import { View, Pressable, type ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '../primitives';

export interface ShareSuccessModalProps {
  visible: boolean;
  platform: string;
  onDone: () => void;
  onViewFeed?: () => void;
  style?: ViewStyle;
}

function ShareSuccessModalComponent({
  visible,
  platform,
  onDone,
  onViewFeed,
}: ShareSuccessModalProps): React.JSX.Element | null {
  const { theme } = useUnistyles();

  const handleDone = useCallback(() => {
    onDone();
  }, [onDone]);

  const handleViewFeed = useCallback(() => {
    onViewFeed?.();
  }, [onViewFeed]);

  if (!visible) return null;

  return (
    <View style={styles.overlay}>
      {/* Backdrop */}
      <Pressable
        style={styles.backdrop}
        onPress={handleDone}
        accessibilityLabel="Dismiss"
        accessibilityRole="button"
      />

      {/* Modal card */}
      <View style={styles.modal}>
        {/* Checkmark circle */}
        <View style={[styles.checkCircle, { backgroundColor: theme.colors.accent }]}>
          <Ionicons name="checkmark" size={40} color={theme.colors.accentButtonText} />
        </View>

        {/* Headline */}
        <Text variant="title2" style={styles.headline}>
          Shared!
        </Text>
        <Text variant="body" style={styles.subtitle}>
          Posted to {platform}
        </Text>

        {/* Actions */}
        <View style={styles.actions}>
          {onViewFeed && (
            <Pressable
              onPress={handleViewFeed}
              style={styles.outlineButton}
              accessibilityLabel="View on Feed"
              accessibilityRole="button"
            >
              <Text variant="headline" style={styles.outlineButtonText}>
                View on Feed
              </Text>
            </Pressable>
          )}
          <Pressable
            onPress={handleDone}
            style={[styles.filledButton, { backgroundColor: theme.colors.accent }]}
            accessibilityLabel="Done"
            accessibilityRole="button"
          >
            <Text variant="headline" style={styles.filledButtonText}>
              Done
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

ShareSuccessModalComponent.displayName = 'ShareSuccessModal';

export const ShareSuccessModal = memo(ShareSuccessModalComponent);
export default ShareSuccessModal;

const styles = StyleSheet.create((theme) => ({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 200,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: theme.colors.overlay,
  },
  modal: {
    backgroundColor: theme.colors.secondaryBackground,
    borderRadius: theme.radii.xl,
    padding: theme.spacing.p6,
    marginHorizontal: theme.spacing.p6,
    alignItems: 'center',
    gap: theme.spacing.p3,
    width: '85%',
    maxWidth: 340,
  },
  checkCircle: {
    width: 72,
    height: 72,
    borderRadius: theme.radii.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.p2,
  },
  headline: {
    color: theme.colors.label,
    textAlign: 'center',
  },
  subtitle: {
    color: theme.colors.secondaryLabel,
    textAlign: 'center',
  },
  actions: {
    width: '100%',
    gap: theme.spacing.p3,
    marginTop: theme.spacing.p3,
  },
  outlineButton: {
    borderWidth: 0.5,
    borderColor: theme.colors.separator,
    borderRadius: theme.radii.md,
    paddingVertical: theme.spacing.p3,
    alignItems: 'center',
  },
  outlineButtonText: {
    color: theme.colors.label,
  },
  filledButton: {
    borderRadius: theme.radii.md,
    paddingVertical: theme.spacing.p3,
    alignItems: 'center',
  },
  filledButtonText: {
    ...theme.typography.headlineBold,
    color: theme.colors.accentButtonText,
  },
}));
