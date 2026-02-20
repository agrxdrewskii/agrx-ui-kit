// src/components/composites/CreateLeagueSheet.tsx
// Tier 1 Composite — Bottom sheet for creating a private friends league

import React, { memo, useCallback, useState } from 'react';
import { View, Pressable, TextInput, Modal } from 'react-native';
import type { ViewStyle } from 'react-native';
import Animated, { SlideInUp, SlideOutDown, Easing } from 'react-native-reanimated';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '../primitives';

// ── Types ───────────────────────────────────────────────────────────────────

export interface CreateLeagueSheetProps {
  visible: boolean;
  onClose: () => void;
  onCreate: (name: string, duration: number) => void;
  style?: ViewStyle;
}

// ── Constants ───────────────────────────────────────────────────────────────

const DURATION_OPTIONS = [
  { label: '1 Week', days: 7 },
  { label: '2 Weeks', days: 14 },
  { label: '1 Month', days: 30 },
] as const;

// ── Component ───────────────────────────────────────────────────────────────

function CreateLeagueSheetComponent({
  visible,
  onClose,
  onCreate,
}: CreateLeagueSheetProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const [name, setName] = useState('');
  const [selectedDuration, setSelectedDuration] = useState(14);

  const handleCreate = useCallback(() => {
    if (name.trim().length === 0) return;
    onCreate(name.trim(), selectedDuration);
    setName('');
    setSelectedDuration(14);
  }, [name, selectedDuration, onCreate]);

  const handleClose = useCallback(() => {
    setName('');
    setSelectedDuration(14);
    onClose();
  }, [onClose]);

  const handleSelectDuration = useCallback((days: number) => {
    setSelectedDuration(days);
  }, []);

  const isDisabled = name.trim().length === 0;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={handleClose}
    >
      <Animated.View
        entering={SlideInUp.duration(300).easing(Easing.bezier(0.25, 0.1, 0.25, 1))}
        exiting={SlideOutDown.duration(250).easing(Easing.out(Easing.cubic))}
        style={styles.container}
      >
        {/* Overlay */}
        <Pressable
          style={styles.overlay}
          onPress={handleClose}
          accessibilityLabel="Close create league sheet"
          accessibilityRole="button"
        >
          <View />
        </Pressable>

        {/* Sheet */}
        <View style={styles.sheet}>
        {/* Handle */}
        <View style={styles.handle} />

        {/* Header */}
        <View style={styles.header}>
          <Text variant="title3" style={styles.headerTitle}>
            Create Friends League
          </Text>
          <Pressable
            onPress={handleClose}
            accessibilityLabel="Close"
            accessibilityRole="button"
            style={styles.closeButton}
          >
            <Ionicons name="close" size={24} color={theme.colors.secondaryLabel} />
          </Pressable>
        </View>

        {/* League name input */}
        <View style={styles.inputSection}>
          <Text variant="caption1" style={styles.label}>
            League Name
          </Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="e.g., Office Trading Club"
            placeholderTextColor={theme.colors.tertiaryLabel}
            maxLength={40}
            accessibilityLabel="League name"
          />
        </View>

        {/* Duration selector */}
        <View style={styles.inputSection}>
          <Text variant="caption1" style={styles.label}>
            Duration
          </Text>
          <View style={styles.pillRow}>
            {DURATION_OPTIONS.map((option) => {
              const isSelected = selectedDuration === option.days;
              return (
                <Pressable
                  key={option.days}
                  onPress={() => handleSelectDuration(option.days)}
                  style={[
                    styles.pill,
                    isSelected && styles.pillSelected,
                  ]}
                  accessibilityLabel={`Duration ${option.label}`}
                  accessibilityRole="button"
                >
                  <Text
                    variant="caption1"
                    style={isSelected ? styles.pillTextSelected : styles.pillText}
                  >
                    {option.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* Info text */}
        <View style={styles.infoRow}>
          <Ionicons
            name="information-circle-outline"
            size={16}
            color={theme.colors.tertiaryLabel}
          />
          <Text variant="caption1" style={styles.infoText}>
            Invite friends via WhatsApp after creation
          </Text>
        </View>

        {/* CTA */}
        <Pressable
          onPress={handleCreate}
          disabled={isDisabled}
          style={[
            styles.ctaButton,
            isDisabled && styles.ctaButtonDisabled,
          ]}
          accessibilityLabel="Create league"
          accessibilityRole="button"
        >
          <Text
            variant="headline"
            style={isDisabled ? styles.ctaTextDisabled : styles.ctaText}
          >
            Create League
          </Text>
        </Pressable>
      </View>
      </Animated.View>
    </Modal>
  );
}

CreateLeagueSheetComponent.displayName = 'CreateLeagueSheet';

export const CreateLeagueSheet = memo(CreateLeagueSheetComponent);

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: theme.colors.overlay,
  },
  sheet: {
    backgroundColor: theme.colors.secondaryBackground,
    borderTopLeftRadius: theme.radii.xl,
    borderTopRightRadius: theme.radii.xl,
    paddingHorizontal: theme.spacing.p4,
    paddingBottom: theme.spacing.p8,
  },
  handle: {
    alignSelf: 'center',
    width: 36,
    height: 4,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.tertiaryLabel,
    marginTop: theme.spacing.p2,
    marginBottom: theme.spacing.p4,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.p5,
  },
  headerTitle: {
    color: theme.colors.label,
  },
  closeButton: {
    padding: theme.spacing.p1,
  },
  inputSection: {
    gap: theme.spacing.p2,
    marginBottom: theme.spacing.p4,
  },
  label: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.secondaryLabel,
  },
  input: {
    backgroundColor: theme.colors.tertiaryBackground,
    borderRadius: theme.radii.md,
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p3,
    color: theme.colors.label,
    ...theme.typography.callout,
  },
  pillRow: {
    flexDirection: 'row',
    gap: theme.spacing.p2,
  },
  pill: {
    flex: 1,
    paddingVertical: theme.spacing.p3,
    alignItems: 'center',
    backgroundColor: theme.colors.tertiaryBackground,
    borderRadius: theme.radii.md,
  },
  pillSelected: {
    backgroundColor: theme.colors.accent,
  },
  pillText: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.secondaryLabel,
  },
  pillTextSelected: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.accentButtonText,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
    marginBottom: theme.spacing.p5,
  },
  infoText: {
    color: theme.colors.tertiaryLabel,
  },
  ctaButton: {
    alignItems: 'center',
    paddingVertical: theme.spacing.p4,
    backgroundColor: theme.colors.accent,
    borderRadius: theme.radii.md,
  },
  ctaButtonDisabled: {
    opacity: 0.4,
  },
  ctaText: {
    color: theme.colors.accentButtonText,
  },
  ctaTextDisabled: {
    color: theme.colors.accentButtonText,
  },
}));
