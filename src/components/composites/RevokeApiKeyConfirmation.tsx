// src/components/composites/RevokeApiKeyConfirmation.tsx
// Tier 1 Composite — Confirmation modal for revoking an API key

import React, { memo, useCallback } from 'react';
import { View, Modal, Pressable } from 'react-native';
import Animated, { FadeIn, FadeOut, Easing } from 'react-native-reanimated';
import { StyleSheet } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard } from '../primitives';
import type { ApiKey } from './ApiKeyRow';

export interface RevokeApiKeyConfirmationProps {
  visible: boolean;
  apiKey?: ApiKey;
  onConfirm: () => void;
  onCancel: () => void;
}

function RevokeApiKeyConfirmationComponent({
  visible,
  apiKey,
  onConfirm,
  onCancel,
}: RevokeApiKeyConfirmationProps) {
  const handleConfirm = useCallback(() => {
    onConfirm();
  }, [onConfirm]);

  const handleCancel = useCallback(() => {
    onCancel();
  }, [onCancel]);

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={handleCancel}>
      <Animated.View
        entering={FadeIn.duration(250).easing(Easing.bezier(0.25, 0.1, 0.25, 1))}
        exiting={FadeOut.duration(200).easing(Easing.out(Easing.cubic))}
        style={styles.overlay}
      >
        <GlassCard style={styles.modal}>
          {/* Warning icon */}
          <View style={styles.iconContainer}>
            <Ionicons name="warning-outline" size={40} style={styles.warningIcon} />
          </View>

          {/* Title */}
          <Text variant="title3" style={styles.title}>
            Revoke API Key?
          </Text>

          {/* Key info */}
          {apiKey ? (
            <View style={styles.keyInfo}>
              <Text variant="body" style={styles.keyLabel}>
                {apiKey.label}
              </Text>
              <Text variant="caption1" style={styles.keyPrefix}>
                {apiKey.keyPrefix}...
              </Text>
            </View>
          ) : null}

          {/* Warning text */}
          <Text variant="body" style={styles.warningText}>
            This action cannot be undone. Applications using this key will lose access.
          </Text>

          {/* Buttons */}
          <View style={styles.buttons}>
            <Pressable
              onPress={handleConfirm}
              style={styles.revokeButton}
              accessibilityLabel="Confirm revoke API key"
              accessibilityRole="button"
            >
              <Text variant="body" style={styles.revokeButtonText}>
                Revoke Key
              </Text>
            </Pressable>
            <Pressable
              onPress={handleCancel}
              style={styles.cancelButton}
              accessibilityLabel="Cancel revoke"
              accessibilityRole="button"
            >
              <Text variant="body" style={styles.cancelButtonText}>
                Cancel
              </Text>
            </Pressable>
          </View>
        </GlassCard>
      </Animated.View>
    </Modal>
  );
}

RevokeApiKeyConfirmationComponent.displayName = 'RevokeApiKeyConfirmation';

export const RevokeApiKeyConfirmation = memo(RevokeApiKeyConfirmationComponent);
export default RevokeApiKeyConfirmation;

const styles = StyleSheet.create((theme) => ({
  overlay: {
    flex: 1,
    backgroundColor: theme.colors.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.p4,
  },
  modal: {
    width: '100%',
    gap: theme.spacing.p4,
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: theme.spacing.p1,
  },
  warningIcon: {
    color: theme.colors.loss,
  },
  title: {
    color: theme.colors.label,
    textAlign: 'center',
  },
  keyInfo: {
    alignItems: 'center',
    gap: theme.spacing.p1,
    backgroundColor: theme.colors.secondaryBackground,
    borderRadius: theme.radii.md,
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p3,
    alignSelf: 'stretch',
  },
  keyLabel: {
    ...theme.typography.bodySemiBold,
    color: theme.colors.label,
  },
  keyPrefix: {
    color: theme.colors.tertiaryLabel,
    fontFamily: theme.fontFamily.mono,
  },
  warningText: {
    color: theme.colors.secondaryLabel,
    textAlign: 'center',
    lineHeight: 22,
  },
  buttons: {
    alignSelf: 'stretch',
    gap: theme.spacing.p3,
  },
  revokeButton: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.loss,
    borderRadius: theme.radii.md,
    paddingVertical: theme.spacing.p3,
  },
  revokeButtonText: {
    ...theme.typography.bodySemiBold,
    color: theme.colors.accentButtonText,
  },
  cancelButton: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radii.md,
    borderWidth: 0.5,
    borderColor: theme.colors.separator,
    paddingVertical: theme.spacing.p3,
  },
  cancelButtonText: {
    ...theme.typography.bodyMedium,
    color: theme.colors.secondaryLabel,
  },
}));
