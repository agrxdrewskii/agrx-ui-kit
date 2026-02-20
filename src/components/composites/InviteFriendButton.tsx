// src/components/composites/InviteFriendButton.tsx
// Tier 1 Composite — Compact invite/share button with badge

import React, { memo, useCallback } from 'react';
import { Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import { Text, Badge } from '../primitives';

// ── Types ───────────────────────────────────────────────────────────────────

export interface InviteFriendButtonProps {
  referralCode: string;
  onPress?: () => void;
  style?: ViewStyle;
}

// ── Component ───────────────────────────────────────────────────────────────

function InviteFriendButtonComponent({
  referralCode,
  onPress,
  style,
}: InviteFriendButtonProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const handlePress = useCallback(async () => {
    const message = `Join me on AGRX! Use my referral code ${referralCode} to sign up and we both get €10 trading credit. https://agrx.app/r/${referralCode}`;
    await Clipboard.setStringAsync(message);
    onPress?.();
  }, [referralCode, onPress]);

  return (
    <Pressable
      onPress={handlePress}
      style={[styles.container, style]}
      accessibilityLabel="Invite friends and earn ten euros each"
      accessibilityRole="button"
    >
      <Ionicons name="person-add-outline" size={20} color={theme.colors.accentButtonText} />
      <Text variant="headline" style={styles.label}>
        Invite Friends
      </Text>
      <Badge variant="gain" mono>€10 each</Badge>
    </Pressable>
  );
}

InviteFriendButtonComponent.displayName = 'InviteFriendButton';

export const InviteFriendButton = memo(InviteFriendButtonComponent);

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.p3,
    paddingVertical: theme.spacing.p3,
    paddingHorizontal: theme.spacing.p4,
    backgroundColor: theme.colors.accent,
    borderRadius: theme.radii.md,
  },
  label: {
    color: theme.colors.accentButtonText,
    flex: 1,
  },
}));
