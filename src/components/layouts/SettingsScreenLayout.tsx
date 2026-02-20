// src/components/layouts/SettingsScreenLayout.tsx
// Tier 2 Layout - Settings screen layout with sections

import React, { memo, useCallback } from 'react';
import { View, Pressable, ScrollView } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard } from '../primitives';

export interface SettingsScreenLayoutProps {
  preferencesSection?: React.ReactNode;
  securitySection?: React.ReactNode;
  user?: {
    name?: string;
    email?: string;
  };
  onLogout?: () => void;
  onBack?: () => void;
}

function SettingsScreenLayoutComponent({
  preferencesSection,
  securitySection,
  user,
  onLogout,
  onBack,
}: SettingsScreenLayoutProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const insets = useSafeAreaInsets();

  const handleBack = useCallback(() => {
    onBack?.();
  }, [onBack]);

  const handleLogout = useCallback(() => {
    onLogout?.();
  }, [onLogout]);

  const initials = user?.name ? user.name.charAt(0).toUpperCase() : '?';

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        {onBack ? (
          <Pressable
            onPress={handleBack}
            style={styles.backButton}
            accessibilityLabel="Go back"
            accessibilityRole="button"
          >
            <Ionicons
              name="chevron-back"
              size={24}
              color={theme.colors.label}
            />
          </Pressable>
        ) : (
          <View style={styles.backPlaceholder} />
        )}
        <Text variant="headline" style={styles.headerTitle}>
          Settings
        </Text>
        <View style={styles.backPlaceholder} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Section */}
        <GlassCard style={styles.sectionCard}>
          <View style={styles.profileRow}>
            <View
              style={[
                styles.avatarCircle,
                { backgroundColor: theme.colors.accent },
              ]}
            >
              <Text variant="title2" style={styles.avatarText}>
                {initials}
              </Text>
            </View>
            <View style={styles.profileInfo}>
              <Text variant="headline" style={styles.profileName}>
                {user?.name ?? 'Your Name'}
              </Text>
              <Text variant="caption1" style={styles.profileEmail}>
                {user?.email ?? 'your@email.com'}
              </Text>
            </View>
          </View>
        </GlassCard>

        {/* Preferences Section */}
        {preferencesSection && (
          <GlassCard style={styles.sectionCard}>
            {preferencesSection}
          </GlassCard>
        )}

        {/* Security Section */}
        {securitySection && (
          <GlassCard style={styles.sectionCard}>
            {securitySection}
          </GlassCard>
        )}

        {/* Log Out */}
        {onLogout && (
          <Pressable
            onPress={handleLogout}
            style={styles.logoutButton}
            accessibilityLabel="Log out"
            accessibilityRole="button"
          >
            <Ionicons
              name="log-out-outline"
              size={20}
              color={theme.colors.loss}
            />
            <Text variant="callout" style={styles.logoutText}>
              Log Out
            </Text>
          </Pressable>
        )}
      </ScrollView>
    </View>
  );
}

SettingsScreenLayoutComponent.displayName = 'SettingsScreenLayout';
export const SettingsScreenLayout = memo(SettingsScreenLayoutComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p3,
  },
  backButton: {
    width: theme.sizes.avatarMd,
    height: theme.sizes.avatarMd,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radii.full,
  },
  backPlaceholder: {
    width: theme.sizes.avatarMd,
    height: theme.sizes.avatarMd,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    color: theme.colors.headingPrimary,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.p4,
    paddingBottom: theme.spacing.sectionGap,
    gap: theme.spacing.p4,
  },
  sectionCard: {
    gap: theme.spacing.p3,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
  },
  avatarCircle: {
    width: theme.sizes.avatarLg,
    height: theme.sizes.avatarLg,
    borderRadius: theme.radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: theme.colors.accentButtonText,
  },
  profileInfo: {
    flex: 1,
    gap: theme.spacing.p1,
  },
  profileName: {
    color: theme.colors.label,
  },
  profileEmail: {
    color: theme.colors.secondaryLabel,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.p2,
    paddingVertical: theme.spacing.p4,
    borderRadius: theme.radii.md,
    backgroundColor: theme.colors.secondaryBackground,
  },
  logoutText: {
    color: theme.colors.loss,
  },
}));
