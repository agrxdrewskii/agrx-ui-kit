// src/components/composites/DemoBanner.tsx
// Tier 1 Composite — Persistent non-dismissible "DEMO MODE" banner

import React, { memo, useCallback } from 'react';
import { View, Pressable } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '../primitives';

export interface DemoBannerProps {
  onGoLive?: () => void;
}

function DemoBannerComponent({ onGoLive }: DemoBannerProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const handleGoLive = useCallback(() => {
    onGoLive?.();
  }, [onGoLive]);

  return (
    <View style={styles.container}>
      <View style={styles.left}>
        <Ionicons
          name="alert-circle"
          size={18}
          color={theme.colors.warn}
        />
        <Text variant="caption1" style={styles.label}>
          DEMO MODE
        </Text>
      </View>

      {onGoLive != null && (
        <Pressable
          onPress={handleGoLive}
          style={styles.goLiveButton}
          accessibilityLabel="Go to live trading"
          accessibilityRole="button"
        >
          <Text variant="caption1" style={styles.goLiveText}>
            Go Live
          </Text>
        </Pressable>
      )}
    </View>
  );
}

DemoBannerComponent.displayName = 'DemoBanner';

export const DemoBanner = memo(DemoBannerComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 40,
    paddingHorizontal: theme.spacing.p3,
    backgroundColor: theme.colors.warnSoft,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.warnTint,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  label: {
    ...theme.typography.caption1Bold,
    color: theme.colors.warn,
    letterSpacing: 1,
  },
  goLiveButton: {
    paddingHorizontal: theme.spacing.p3,
    paddingVertical: theme.spacing.p1,
    borderRadius: theme.radii.sm,
    backgroundColor: theme.colors.accent,
  },
  goLiveText: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.accentButtonText,
  },
}));
