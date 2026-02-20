// src/components/composites/ShareButtons.tsx
// Tier 1 Composite — Inline horizontal share button row

import React, { memo, useCallback } from 'react';
import { View, Pressable, ScrollView, type ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '../primitives';
import type { SharePlatform } from './ShareSheet';

interface PlatformButton {
  key: SharePlatform;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
}

const PLATFORMS: PlatformButton[] = [
  { key: 'instagram', label: 'Instagram', icon: 'logo-instagram' },
  { key: 'whatsapp', label: 'WhatsApp', icon: 'logo-whatsapp' },
  { key: 'facebook', label: 'Facebook', icon: 'logo-facebook' },
  { key: 'x', label: 'X', icon: 'logo-twitter' },
  { key: 'agrx_feed', label: 'AGRX Feed', icon: 'people-outline' },
  { key: 'download', label: 'Download', icon: 'download-outline' },
];

export interface ShareButtonsProps {
  onShare: (platform: SharePlatform) => void;
  style?: ViewStyle;
}

function ShareButtonsComponent({ onShare, style }: ShareButtonsProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const handlePress = useCallback(
    (platform: SharePlatform) => {
      onShare(platform);
    },
    [onShare],
  );

  return (
    <View style={style}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {PLATFORMS.map((p) => (
          <Pressable
            key={p.key}
            onPress={() => handlePress(p.key)}
            style={styles.button}
            accessibilityLabel={`Share to ${p.label}`}
            accessibilityRole="button"
          >
            <View style={styles.circle}>
              <Ionicons name={p.icon} size={20} color={theme.colors.accent} />
            </View>
            <Text variant="caption2" style={styles.label}>
              {p.label}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

ShareButtonsComponent.displayName = 'ShareButtons';

export const ShareButtons = memo(ShareButtonsComponent);
export default ShareButtons;

const styles = StyleSheet.create((theme) => ({
  scrollContent: {
    paddingHorizontal: theme.spacing.p4,
    gap: theme.spacing.p4,
  },
  button: {
    alignItems: 'center',
    gap: theme.spacing.p1,
  },
  circle: {
    width: 44,
    height: 44,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.tertiaryBackground,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    color: theme.colors.secondaryLabel,
  },
}));
