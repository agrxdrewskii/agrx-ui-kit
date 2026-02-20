// src/components/composites/TakeABreakModal.tsx
// Tier 1 Composite — Take-a-break overlay modal with duration selection

import React, { memo, useCallback, useState } from 'react';
import { View, Pressable, Modal } from 'react-native';
import Animated, { FadeIn, FadeOut, Easing } from 'react-native-reanimated';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '../primitives';

// ── Types ───────────────────────────────────────────────────────────────────

export type BreakDuration = '24h' | '7d' | '30d';

export interface TakeABreakModalProps {
  visible: boolean;
  onClose: () => void;
  onConfirm: (duration: BreakDuration) => void;
}

// ── Helpers ─────────────────────────────────────────────────────────────────

const DURATION_OPTIONS: { value: BreakDuration; label: string }[] = [
  { value: '24h', label: '24 Hours' },
  { value: '7d', label: '7 Days' },
  { value: '30d', label: '30 Days' },
];

// ── Component ───────────────────────────────────────────────────────────────

function TakeABreakModalComponent({
  visible,
  onClose,
  onConfirm,
}: TakeABreakModalProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const [selectedDuration, setSelectedDuration] = useState<BreakDuration | null>(null);

  const handleSelect = useCallback((duration: BreakDuration) => {
    setSelectedDuration(duration);
  }, []);

  const handleConfirm = useCallback(() => {
    if (selectedDuration) {
      onConfirm(selectedDuration);
      setSelectedDuration(null);
    }
  }, [selectedDuration, onConfirm]);

  const handleCancel = useCallback(() => {
    setSelectedDuration(null);
    onClose();
  }, [onClose]);

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={handleCancel}>
      <Animated.View
        entering={FadeIn.duration(250).easing(Easing.bezier(0.25, 0.1, 0.25, 1))}
        exiting={FadeOut.duration(200).easing(Easing.out(Easing.cubic))}
        style={styles.overlay}
      >
        <View style={[styles.card, { backgroundColor: theme.colors.cardSurface, borderColor: theme.colors.cardBorder }]}>
          {/* Header icon */}
          <View style={styles.iconCircle}>
            <View style={[styles.iconCircleTint, { backgroundColor: theme.colors.warn }]} />
            <Ionicons name="pause-circle-outline" size={36} color={theme.colors.warn} />
          </View>

          {/* Title + description */}
          <Text variant="title3" style={styles.title}>
            Take a Break
          </Text>
          <Text variant="body" style={styles.description}>
            Stepping away helps avoid emotional trading decisions. Choose how long you want to pause.
          </Text>

          {/* Duration options */}
          <View style={styles.optionsColumn}>
            {DURATION_OPTIONS.map((opt) => {
              const selected = selectedDuration === opt.value;
              return (
                <Pressable
                  key={opt.value}
                  onPress={() => handleSelect(opt.value)}
                  accessibilityLabel={`Select break duration: ${opt.label}`}
                  accessibilityRole="button"
                  style={[
                    styles.optionButton,
                    {
                      borderColor: selected ? theme.colors.accent : theme.colors.separator,
                      backgroundColor: selected ? 'transparent' : 'transparent',
                    },
                  ]}
                >
                  {selected && (
                    <View style={[styles.optionSelectedTint, { backgroundColor: theme.colors.accent }]} />
                  )}
                  <Text
                    variant="headline"
                    style={{ color: selected ? theme.colors.accent : theme.colors.label }}
                  >
                    {opt.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* Warning */}
          <View style={styles.warningRow}>
            <Ionicons name="information-circle-outline" size={16} color={theme.colors.warn} />
            <Text variant="caption1" style={styles.warningText}>
              You will be logged out and cannot trade during this period
            </Text>
          </View>

          {/* Buttons */}
          <View style={styles.buttonsColumn}>
            <Pressable
              onPress={handleConfirm}
              accessibilityLabel="Confirm break"
              accessibilityRole="button"
              style={[styles.confirmButton, { backgroundColor: theme.colors.loss, opacity: selectedDuration ? 1 : 0.5 }]}
              disabled={!selectedDuration}
            >
              <Text variant="headline" style={styles.confirmButtonText}>
                Confirm Break
              </Text>
            </Pressable>

            <Pressable
              onPress={handleCancel}
              accessibilityLabel="Cancel take a break"
              accessibilityRole="button"
              style={styles.cancelButton}
            >
              <Text variant="headline" style={styles.cancelButtonText}>
                Cancel
              </Text>
            </Pressable>
          </View>
        </View>
      </Animated.View>
    </Modal>
  );
}

TakeABreakModalComponent.displayName = 'TakeABreakModal';

export const TakeABreakModal = memo(TakeABreakModalComponent);

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  overlay: {
    flex: 1,
    backgroundColor: theme.colors.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.p6,
  },
  card: {
    width: '100%',
    borderRadius: theme.radii.xl,
    padding: theme.spacing.p6,
    gap: theme.spacing.p4,
    alignItems: 'center',
    borderWidth: 0.5,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: theme.radii.full,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  iconCircleTint: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.12,
  },
  title: {
    color: theme.colors.label,
    textAlign: 'center',
  },
  description: {
    color: theme.colors.secondaryLabel,
    textAlign: 'center',
  },
  optionsColumn: {
    width: '100%',
    gap: theme.spacing.p3,
  },
  optionButton: {
    paddingVertical: theme.spacing.p4,
    borderRadius: theme.radii.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  optionSelectedTint: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.08,
  },
  warningRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
    paddingHorizontal: theme.spacing.p2,
  },
  warningText: {
    color: theme.colors.warn,
    flex: 1,
  },
  buttonsColumn: {
    width: '100%',
    gap: theme.spacing.p3,
  },
  confirmButton: {
    paddingVertical: theme.spacing.p4,
    borderRadius: theme.radii.md,
    alignItems: 'center',
  },
  confirmButtonText: {
    color: theme.colors.accentButtonText,
  },
  cancelButton: {
    paddingVertical: theme.spacing.p3,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: theme.colors.secondaryLabel,
  },
}));
