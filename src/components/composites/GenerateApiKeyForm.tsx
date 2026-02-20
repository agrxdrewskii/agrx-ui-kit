// src/components/composites/GenerateApiKeyForm.tsx
// Tier 1 Composite — Modal form for generating a new API key with label + permissions

import React, { memo, useCallback, useState } from 'react';
import { View, Modal, Pressable, TextInput } from 'react-native';
import Animated, { FadeIn, FadeOut, Easing } from 'react-native-reanimated';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard } from '../primitives';
import type { ApiPermission } from './ApiKeyRow';

export interface GenerateApiKeyFormProps {
  visible: boolean;
  onClose: () => void;
  onGenerate: (label: string, permissions: ApiPermission[]) => void;
}

interface PermissionOption {
  key: ApiPermission;
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  description: string;
}

const PERMISSION_OPTIONS: PermissionOption[] = [
  {
    key: 'read',
    icon: 'eye-outline',
    label: 'Read',
    description: 'View account data, positions, and history',
  },
  {
    key: 'trade',
    icon: 'swap-horizontal-outline',
    label: 'Trade',
    description: 'Execute trades and manage orders',
  },
  {
    key: 'withdraw',
    icon: 'arrow-up-circle-outline',
    label: 'Withdraw',
    description: 'Request withdrawals to linked accounts',
  },
  {
    key: 'stream',
    icon: 'pulse-outline',
    label: 'Stream',
    description: 'Connect to real-time WebSocket feeds',
  },
];

function GenerateApiKeyFormComponent({ visible, onClose, onGenerate }: GenerateApiKeyFormProps) {
  const { theme } = useUnistyles();
  const [label, setLabel] = useState('');
  const [selectedPermissions, setSelectedPermissions] = useState<ApiPermission[]>([]);

  const handleToggle = useCallback((perm: ApiPermission) => {
    setSelectedPermissions((prev) =>
      prev.includes(perm) ? prev.filter((p) => p !== perm) : [...prev, perm],
    );
  }, []);

  const handleGenerate = useCallback(() => {
    if (!label.trim() || selectedPermissions.length === 0) return;
    onGenerate(label.trim(), selectedPermissions);
    setLabel('');
    setSelectedPermissions([]);
  }, [label, selectedPermissions, onGenerate]);

  const handleClose = useCallback(() => {
    setLabel('');
    setSelectedPermissions([]);
    onClose();
  }, [onClose]);

  const isDisabled = !label.trim() || selectedPermissions.length === 0;

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={handleClose}>
      <Animated.View
        entering={FadeIn.duration(250).easing(Easing.bezier(0.25, 0.1, 0.25, 1))}
        exiting={FadeOut.duration(200).easing(Easing.out(Easing.cubic))}
        style={styles.overlay}
      >
        <GlassCard style={styles.modal}>
          {/* Header */}
          <View style={styles.header}>
            <Text variant="title3" style={styles.headerTitle}>
              Generate API Key
            </Text>
            <Pressable
              onPress={handleClose}
              accessibilityLabel="Close generate key form"
              accessibilityRole="button"
              hitSlop={8}
            >
              <Ionicons name="close" size={24} style={styles.closeIcon} />
            </Pressable>
          </View>

          {/* Label input */}
          <View style={styles.inputSection}>
            <Text variant="subhead" style={styles.inputLabel}>
              Label
            </Text>
            <TextInput
              style={styles.textInput}
              value={label}
              onChangeText={setLabel}
              placeholder="e.g., Trading Bot"
              placeholderTextColor={theme.colors.tertiaryLabel}
              accessibilityLabel="API key label"
            />
          </View>

          {/* Permissions */}
          <View style={styles.permissionsSection}>
            <Text variant="subhead" style={styles.inputLabel}>
              Permissions
            </Text>
            {PERMISSION_OPTIONS.map((opt) => {
              const selected = selectedPermissions.includes(opt.key);
              return (
                <Pressable
                  key={opt.key}
                  onPress={() => handleToggle(opt.key)}
                  style={[styles.permRow, selected && styles.permRowSelected]}
                  accessibilityLabel={`${selected ? 'Deselect' : 'Select'} ${opt.label} permission`}
                  accessibilityRole="button"
                >
                  <Ionicons name={opt.icon} size={22} style={styles.permIcon} />
                  <View style={styles.permInfo}>
                    <Text variant="body" style={styles.permLabel}>
                      {opt.label}
                    </Text>
                    <Text variant="caption1" style={styles.permDesc}>
                      {opt.description}
                    </Text>
                    {opt.key === 'withdraw' && (
                      <Text variant="caption2" style={styles.withdrawWarning}>
                        Grants withdrawal access — use with caution
                      </Text>
                    )}
                  </View>
                  <Ionicons
                    name={selected ? 'checkmark-circle' : 'ellipse-outline'}
                    size={22}
                    style={selected ? styles.toggleOn : styles.toggleOff}
                  />
                </Pressable>
              );
            })}
          </View>

          {/* Generate CTA */}
          <Pressable
            onPress={handleGenerate}
            disabled={isDisabled}
            style={[styles.generateButton, isDisabled && styles.generateButtonDisabled]}
            accessibilityLabel="Generate API key"
            accessibilityRole="button"
          >
            <Text variant="body" style={styles.generateText}>
              Generate Key
            </Text>
          </Pressable>
        </GlassCard>
      </Animated.View>
    </Modal>
  );
}

GenerateApiKeyFormComponent.displayName = 'GenerateApiKeyForm';

export const GenerateApiKeyForm = memo(GenerateApiKeyFormComponent);
export default GenerateApiKeyForm;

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
    maxHeight: '85%',
    gap: theme.spacing.p4,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    color: theme.colors.label,
  },
  closeIcon: {
    color: theme.colors.tertiaryLabel,
  },
  inputSection: {
    gap: theme.spacing.p2,
  },
  inputLabel: {
    color: theme.colors.secondaryLabel,
  },
  textInput: {
    backgroundColor: theme.colors.tertiaryBackground,
    borderRadius: theme.radii.md,
    borderWidth: 0.5,
    borderColor: theme.colors.inputBorder,
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p3,
    color: theme.colors.label,
    ...theme.typography.body,
  },
  permissionsSection: {
    gap: theme.spacing.p2,
  },
  permRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
    padding: theme.spacing.p3,
    borderRadius: theme.radii.md,
    borderWidth: 0.5,
    borderColor: theme.colors.separator,
    backgroundColor: theme.colors.secondaryBackground,
  },
  permRowSelected: {
    borderColor: theme.colors.accent,
  },
  permIcon: {
    color: theme.colors.secondaryLabel,
  },
  permInfo: {
    flex: 1,
    gap: theme.spacing.p1,
  },
  permLabel: {
    ...theme.typography.bodySemiBold,
    color: theme.colors.label,
  },
  permDesc: {
    color: theme.colors.tertiaryLabel,
  },
  withdrawWarning: {
    color: theme.colors.loss,
  },
  toggleOn: {
    color: theme.colors.accent,
  },
  toggleOff: {
    color: theme.colors.tertiaryLabel,
  },
  generateButton: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.accent,
    borderRadius: theme.radii.md,
    paddingVertical: theme.spacing.p3,
  },
  generateButtonDisabled: {
    opacity: 0.4,
  },
  generateText: {
    ...theme.typography.bodySemiBold,
    color: theme.colors.accentButtonText,
  },
}));
