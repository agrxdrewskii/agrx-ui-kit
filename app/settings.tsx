// app/settings.tsx
// Settings screen — Theme selector, Mode toggle, sub-settings navigation

import React, { useCallback } from 'react';
import { View, Pressable, Alert } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SettingsScreenLayout } from '@/components/layouts/SettingsScreenLayout';
import { ThemeSelector, type ThemeName } from '@/components/composites/ThemeSelector';
import { Text, Switch, GlassCard } from '@/components/primitives';
import { useModeStore } from '@/stores/useModeStore';
import { useThemeStore } from '@/stores/useThemeStore';
import { TabErrorBoundary } from '@/components/composites/TabErrorBoundary' ;

// ─── Settings Row ────────────────────────────────────────────────────────────

const SettingsRow = React.memo(function SettingsRow({
  icon,
  label,
  onPress,
}: {
  icon: string;
  label: string;
  onPress: () => void;
}) {
  const { theme } = useUnistyles();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.settingsRow, pressed && styles.rowPressed]}
      accessibilityLabel={label}
      accessibilityRole="button"
    >
      <Ionicons name={icon as keyof typeof Ionicons.glyphMap} size={20} color={theme.colors.accent} />
      <Text variant="body" style={styles.settingsRowLabel}>{label}</Text>
      <Ionicons name="chevron-forward" size={16} color={theme.colors.tertiaryLabel} />
    </Pressable>
  );
});
SettingsRow.displayName = 'SettingsRow';

// ─── Screen ──────────────────────────────────────────────────────────────────

export default function SettingsScreen() {
  const router = useRouter();
  const mode = useModeStore((s) => s.mode);
  const setMode = useModeStore((s) => s.setMode);
  const themeName = useThemeStore((s) => s.themeName);
  const setTheme = useThemeStore((s) => s.setTheme);
  const isAdvanced = mode === 'advanced';

  const handleThemeChange = useCallback(
    (name: ThemeName) => setTheme(name),
    [setTheme],
  );

  const handleBack = useCallback(() => router.back(), [router]);

  const handleLogout = useCallback(
    () =>
      Alert.alert('Log Out', 'Are you sure?', [
        { text: 'Cancel' },
        { text: 'Log Out', style: 'destructive', onPress: () => {} },
      ]),
    [],
  );

  const handleNotificationsPress = useCallback(
    () => router.push('/notification-settings'),
    [router],
  );
  const handleResponsiblePress = useCallback(
    () => router.push('/responsible-trading'),
    [router],
  );
  const handleReferralPress = useCallback(
    () => router.push('/referral'),
    [router],
  );
  const handleApiPress = useCallback(
    () => router.push('/api-settings'),
    [router],
  );

  return (
    <TabErrorBoundary tabName="Settings">
      <View style={styles.root} accessibilityLabel="Settings screen" accessibilityRole="none">
      <SettingsScreenLayout
        onBack={handleBack}
        onLogout={handleLogout}
        user={{ name: 'Andreas', email: 'andreas@agrx.app' }}
        preferencesSection={
          <View style={styles.section}>
            {/* Theme Selector */}
            <View style={styles.sectionBlock}>
              <Text variant="headline" style={styles.sectionLabel}>Appearance</Text>
              <ThemeSelector value={themeName} onValueChange={handleThemeChange} />
            </View>

            {/* Mode Toggle */}
            <View style={styles.sectionBlock}>
              <Text variant="headline" style={styles.sectionLabel}>Trading Mode</Text>
              <GlassCard>
                <View style={styles.modeRow}>
                  <View style={styles.modeInfo}>
                    <Text variant="body" style={styles.modeTitle}>
                      {isAdvanced ? 'Advanced' : 'Simple'}
                    </Text>
                    <Text variant="caption1" style={styles.modeDesc}>
                      {isAdvanced
                        ? 'Professional tools and full terminology'
                        : 'Plain language for beginners'}
                    </Text>
                  </View>
                  <Switch
                    value={isAdvanced}
                    onValueChange={(v) => setMode(v ? 'advanced' : 'simple')}
                  />
                </View>
              </GlassCard>
            </View>

            {/* Quick Links */}
            <View style={styles.sectionBlock}>
              <Text variant="headline" style={styles.sectionLabel}>More</Text>
              <GlassCard noPadding>
                <View style={styles.linkList}>
                  <SettingsRow icon="notifications-outline" label="Notifications" onPress={handleNotificationsPress} />
                  <View style={styles.linkSep} />
                  <SettingsRow icon="shield-checkmark-outline" label="Responsible Trading" onPress={handleResponsiblePress} />
                  <View style={styles.linkSep} />
                  <SettingsRow icon="gift-outline" label="Referral Program" onPress={handleReferralPress} />
                  <View style={styles.linkSep} />
                  <SettingsRow icon="code-outline" label="API & Integrations" onPress={handleApiPress} />
                </View>
              </GlassCard>
            </View>
          </View>
        }
      />
      </View>
    </TabErrorBoundary>
  );
}

const styles = StyleSheet.create((theme) => ({
  root: {
    flex: 1,
  },
  section: {
    gap: theme.spacing.p5,
  },
  sectionBlock: {
    gap: theme.spacing.p2,
  },
  sectionLabel: {
    color: theme.colors.secondaryLabel,
    paddingLeft: theme.spacing.p1,
  },
  modeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  modeInfo: {
    flex: 1,
    gap: theme.spacing.p1,
  },
  modeTitle: {
    ...theme.typography.bodySemiBold,
    color: theme.colors.label,
  },
  modeDesc: {
    color: theme.colors.tertiaryLabel,
  },
  settingsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.p3,
    paddingHorizontal: theme.spacing.p4,
    gap: theme.spacing.p3,
  },
  rowPressed: {
    opacity: 0.6,
  },
  settingsRowLabel: {
    flex: 1,
    color: theme.colors.label,
  },
  linkList: {
    paddingVertical: theme.spacing.p1,
  },
  linkSep: {
      height: StyleSheet.hairlineWidth,
      backgroundColor: theme.colors.separator,
      marginLeft: theme.spacing.p5 + theme.spacing.p3 + theme.spacing.p4,
    },
}));
