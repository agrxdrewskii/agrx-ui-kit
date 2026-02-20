// src/components/primitives/ScreenBackground.tsx
// Tier 0 Primitive — Simple bottom-up gradient wash behind screen content.
//
// Place as the FIRST CHILD of a screen's root View.
// Single gradient layer: transparent at top, subtle color at bottom.

import React, { memo } from 'react';
import { View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

export interface ScreenBackgroundProps {
  enabled?: boolean;
}

function ScreenBackgroundComponent({
  enabled = true,
}: ScreenBackgroundProps): React.JSX.Element | null {
  const { theme } = useUnistyles();

  if (!enabled) return null;

  const cfg = theme.screenBg;

  return (
    <View style={styles.container} pointerEvents="none">
      <LinearGradient
        colors={cfg.colors as [string, string, ...string[]]}
        start={cfg.start}
        end={cfg.end}
        style={styles.layer}
      />
    </View>
  );
}

ScreenBackgroundComponent.displayName = 'ScreenBackground';

export const ScreenBackground = memo(ScreenBackgroundComponent);

const styles = StyleSheet.create(() => ({
  container: {
    position: 'absolute' as const,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  layer: {
    position: 'absolute' as const,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
}));
