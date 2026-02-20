// src/components/primitives/Watermark.tsx
// Tier 0 Primitive — Semi-transparent rotated watermark overlay

import React, { memo } from 'react';
import { View, type ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Text } from './Text';

export interface WatermarkProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

function WatermarkComponent({ children, style }: WatermarkProps): React.JSX.Element {
  return (
    <View style={[styles.container, style]} pointerEvents="none">
      <Text variant="largeTitle" style={styles.text}>{children}</Text>
    </View>
  );
}

WatermarkComponent.displayName = 'Watermark';

export const Watermark = memo(WatermarkComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: theme.colors.quaternaryLabel,
    textAlign: 'center',
    transform: [{ rotate: '-30deg' }],
  },
}));
