// src/components/composites/ConfirmationDialog.tsx
// Tier 1 Composite - Confirmation dialog modal

import React, { memo, useCallback } from 'react';
import { View, Pressable } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard } from '../primitives';

export interface ConfirmationDialogProps {
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel?: () => void;
  variant?: 'default' | 'destructive';
}

function ConfirmationDialogComponent({
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  onConfirm,
  onCancel,
  variant = 'default',
}: ConfirmationDialogProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const handleConfirm = useCallback(() => {
    onConfirm();
  }, [onConfirm]);

  const handleCancel = useCallback(() => {
    onCancel?.();
  }, [onCancel]);

  const isDestructive = variant === 'destructive';
  const iconName = isDestructive ? 'alert-circle' : 'checkmark-circle';
  const iconColor = isDestructive ? theme.colors.loss : theme.colors.accent;
  const confirmBgColor = isDestructive ? theme.colors.loss : theme.colors.accent;

  return (
    <View style={styles.overlay}>
      <Pressable
        style={styles.backdropTouchable}
        onPress={handleCancel}
        accessibilityLabel="Close dialog"
        accessibilityRole="button"
      />
      <GlassCard style={styles.card}>
        <View style={styles.iconContainer}>
          <Ionicons name={iconName} size={48} color={iconColor} />
        </View>

        <Text variant="headline" style={styles.title}>
          {title}
        </Text>

        <Text variant="body" style={styles.message}>
          {message}
        </Text>

        <View style={styles.actions}>
          {onCancel && (
            <Pressable
              onPress={handleCancel}
              style={styles.cancelButton}
              accessibilityLabel={cancelText}
              accessibilityRole="button"
            >
              <Text variant="callout" style={styles.cancelText}>
                {cancelText}
              </Text>
            </Pressable>
          )}

          <Pressable
            onPress={handleConfirm}
            style={[styles.confirmButton, { backgroundColor: confirmBgColor }]}
            accessibilityLabel={confirmText}
            accessibilityRole="button"
          >
            <Text variant="callout" style={styles.confirmText}>
              {confirmText}
            </Text>
          </Pressable>
        </View>
      </GlassCard>
    </View>
  );
}

ConfirmationDialogComponent.displayName = 'ConfirmationDialog';

export const ConfirmationDialog = memo(ConfirmationDialogComponent);

const styles = StyleSheet.create((theme) => ({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: theme.colors.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.p4,
  },
  backdropTouchable: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  card: {
    width: '85%',
    maxWidth: 400,
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: theme.spacing.p3,
  },
  title: {
    color: theme.colors.label,
    textAlign: 'center',
    marginBottom: theme.spacing.p2,
  },
  message: {
    color: theme.colors.secondaryLabel,
    textAlign: 'center',
    marginBottom: theme.spacing.p4,
  },
  actions: {
    flexDirection: 'row',
    gap: theme.spacing.p3,
    width: '100%',
  },
  cancelButton: {
    flex: 1,
    paddingVertical: theme.spacing.p3,
    borderRadius: theme.radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.secondaryBackground,
  },
  cancelText: {
    color: theme.colors.secondaryLabel,
  },
  confirmButton: {
    flex: 1,
    paddingVertical: theme.spacing.p3,
    borderRadius: theme.radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmText: {
    color: theme.colors.accentButtonText,
  },
}));
