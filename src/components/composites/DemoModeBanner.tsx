// src/components/primitives/DemoModeBanner.tsx
// Tier 0 Primitive - Demo mode banner component

import React, { memo } from 'react';
import { View } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { Text } from '../primitives';

export interface DemomodebannerProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

function DemoModeBannerComponent({ children, style }: DemomodebannerProps): React.JSX.Element {
  return (
    <View style={[styles.container, style]}>
      <Text style={styles.text}>{children}</Text>
    </View>
  );
}

DemoModeBannerComponent.displayName = 'DemoModeBanner';
export const DemoModeBanner = memo(DemoModeBannerComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    padding: theme.spacing.p3,
    backgroundColor: theme.colors.warnSoft,
    borderRadius: theme.radii.md,
    borderWidth: 1,
    borderColor: theme.colors.warn,
    alignItems: 'center',
  },
  text: {
    ...theme.typography.headline,
    color: theme.colors.warn,
    textAlign: 'center',
  },
}));
