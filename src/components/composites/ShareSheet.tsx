// src/components/composites/ShareSheet.tsx
// Tier 1 Composite — Share destination selector bottom sheet

import React, { memo, useCallback } from 'react';
import { View, Pressable, type ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '../primitives';

export type SharePlatform =
  | 'instagram'
  | 'whatsapp'
  | 'facebook'
  | 'x'
  | 'agrx_feed'
  | 'download';

interface PlatformOption {
  key: SharePlatform;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
}

const PLATFORMS: PlatformOption[] = [
  { key: 'instagram', label: 'Instagram', icon: 'logo-instagram' },
  { key: 'whatsapp', label: 'WhatsApp', icon: 'logo-whatsapp' },
  { key: 'facebook', label: 'Facebook', icon: 'logo-facebook' },
  { key: 'x', label: 'X', icon: 'logo-twitter' },
  { key: 'agrx_feed', label: 'AGRX Feed', icon: 'people-outline' },
  { key: 'download', label: 'Download', icon: 'download-outline' },
];

export interface ShareSheetProps {
  onShare: (platform: SharePlatform) => void;
  visible: boolean;
  onClose: () => void;
  style?: ViewStyle;
}

function ShareSheetComponent({
  onShare,
  visible,
  onClose,
}: ShareSheetProps): React.JSX.Element | null {
  const { theme } = useUnistyles();

  const handlePlatformPress = useCallback(
    (platform: SharePlatform) => {
      onShare(platform);
    },
    [onShare],
  );

  const handleClose = useCallback(() => {
    onClose();
  }, [onClose]);

  if (!visible) return null;

  return (
    <View style={styles.overlay}>
      {/* Semi-transparent backdrop */}
      <Pressable
        style={styles.backdrop}
        onPress={handleClose}
        accessibilityLabel="Close share sheet"
        accessibilityRole="button"
      />

      {/* Bottom sheet */}
      <View style={styles.sheet}>
        {/* Handle + header */}
        <View style={styles.handle} />
        <View style={styles.header}>
          <Text variant="title3" style={styles.headerTitle}>
            Share to
          </Text>
          <Pressable
            onPress={handleClose}
            accessibilityLabel="Close"
            accessibilityRole="button"
            style={styles.closeButton}
          >
            <Ionicons name="close" size={22} color={theme.colors.secondaryLabel} />
          </Pressable>
        </View>

        {/* Platform grid: 2 rows x 3 columns */}
        <View style={styles.grid}>
          {PLATFORMS.map((p) => (
            <Pressable
              key={p.key}
              onPress={() => handlePlatformPress(p.key)}
              style={styles.gridItem}
              accessibilityLabel={`Share to ${p.label}`}
              accessibilityRole="button"
            >
              <View style={styles.iconCircle}>
                <Ionicons name={p.icon} size={24} color={theme.colors.accent} />
              </View>
              <Text variant="caption1" style={styles.platformLabel}>
                {p.label}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>
    </View>
  );
}

ShareSheetComponent.displayName = 'ShareSheet';

export const ShareSheet = memo(ShareSheetComponent);
export default ShareSheet;

const styles = StyleSheet.create((theme) => ({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    zIndex: 100,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: theme.colors.overlay,
  },
  sheet: {
    backgroundColor: theme.colors.secondaryBackground,
    borderTopLeftRadius: theme.radii.xl,
    borderTopRightRadius: theme.radii.xl,
    paddingHorizontal: theme.spacing.p4,
    paddingBottom: theme.spacing.p8,
    paddingTop: theme.spacing.p3,
    gap: theme.spacing.p4,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.separator,
    alignSelf: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    ...theme.typography.title3Bold,
    color: theme.colors.label,
  },
  closeButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.p4,
  },
  gridItem: {
    width: '28%',
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  iconCircle: {
    width: theme.sizes.touchTargetLg,
    height: theme.sizes.touchTargetLg,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.tertiaryBackground,
    alignItems: 'center',
    justifyContent: 'center',
  },
  platformLabel: {
    color: theme.colors.secondaryLabel,
    textAlign: 'center',
  },
}));
