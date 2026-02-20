// src/components/composites/NotificationSettingsRow.tsx
// Tier 1 Composite — Single notification setting toggle row

import React, { memo, useCallback } from 'react';
import { View, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '../primitives';

// ── Types ───────────────────────────────────────────────────────────────────

export interface NotificationSettingsRowProps {
  title: string;
  description?: string;
  iconName: string;
  enabled: boolean;
  onToggle: (enabled: boolean) => void;
  style?: ViewStyle;
}

// ── Component ───────────────────────────────────────────────────────────────

function NotificationSettingsRowComponent({
  title,
  description,
  iconName,
  enabled,
  onToggle,
  style,
}: NotificationSettingsRowProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const handleToggle = useCallback(() => {
    onToggle(!enabled);
  }, [onToggle, enabled]);

  return (
    <View style={[styles.container, style]}>
      {/* Icon */}
      <View style={styles.iconCircle}>
        <View style={styles.iconTint} />
        <Ionicons
          name={iconName as keyof typeof Ionicons.glyphMap}
          size={18}
          color={theme.colors.accent}
        />
      </View>

      {/* Text column */}
      <View style={styles.textColumn}>
        <Text variant="headline" style={styles.title}>
          {title}
        </Text>
        {description ? (
          <Text variant="caption1" style={styles.description}>
            {description}
          </Text>
        ) : null}
      </View>

      {/* Toggle */}
      <Pressable
        onPress={handleToggle}
        accessibilityLabel={`Toggle ${title} ${enabled ? 'off' : 'on'}`}
        accessibilityRole="switch"
        style={styles.toggleHitArea}
      >
        <View style={[styles.toggleTrack, enabled && styles.toggleTrackOn]}>
          <View style={[styles.toggleThumb, enabled && styles.toggleThumbOn]} />
        </View>
      </Pressable>
    </View>
  );
}

NotificationSettingsRowComponent.displayName = 'NotificationSettingsRow';

export const NotificationSettingsRow = memo(NotificationSettingsRowComponent);

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
    paddingVertical: theme.spacing.p3,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.separator,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: theme.radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  iconTint: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: theme.colors.accent,
    opacity: 0.1,
  },
  textColumn: {
    flex: 1,
    gap: theme.spacing.p1,
  },
  title: {
    color: theme.colors.label,
  },
  description: {
    color: theme.colors.secondaryLabel,
  },
  toggleHitArea: {
    padding: theme.spacing.p1,
  },
  toggleTrack: {
    width: 48,
    height: 28,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.tertiaryBackground,
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.p0_5,
  },
  toggleTrackOn: {
    backgroundColor: theme.colors.accent,
  },
  toggleThumb: {
    width: theme.sizes.iconLg,
    height: theme.sizes.iconLg,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.secondaryLabel,
  },
  toggleThumbOn: {
    alignSelf: 'flex-end',
    backgroundColor: theme.colors.accentButtonText,
  },
}));
