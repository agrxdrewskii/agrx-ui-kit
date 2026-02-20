// src/components/composites/OfflineBanner.tsx
// Tier 1 Composite — Shows a persistent banner when the device is offline
//
// Usage: Place in AppLayout so it appears above all screens.
//   <OfflineBanner />

import { memo, useEffect, useState } from 'react';
import { StyleSheet } from 'react-native-unistyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import NetInfo from '@react-native-community/netinfo';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '../primitives/Text';

function OfflineBannerComponent(): React.JSX.Element | null {
  const [isOffline, setIsOffline] = useState(false);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      setIsOffline(!(state.isConnected && state.isInternetReachable !== false));
    });
    return unsubscribe;
  }, []);

  if (!isOffline) return null;

  return (
    <Animated.View
      entering={FadeIn.duration(200)}
      exiting={FadeOut.duration(200)}
      style={[styles.container, { paddingTop: insets.top + 4 }]}
      accessibilityLabel="You are offline. Some features may be unavailable."
      accessibilityRole="alert"
    >
      <Ionicons name="cloud-offline-outline" size={16} style={styles.icon} />
      <Text variant="caption1" style={styles.text}>
        No internet connection
      </Text>
    </Animated.View>
  );
}

OfflineBannerComponent.displayName = 'OfflineBanner';
export const OfflineBanner = memo(OfflineBannerComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.p2,
    paddingBottom: theme.spacing.p2,
    backgroundColor: theme.colors.lossSoft,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.lossTint,
  },
  icon: {
    color: theme.colors.loss,
  },
  text: {
    color: theme.colors.loss,
  },
}));
