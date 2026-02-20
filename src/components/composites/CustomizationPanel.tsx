// src/components/composites/CustomizationPanel.tsx
// Stub — Panel for customizing settings/preferences

import React, { memo } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Text } from '../primitives';

interface CustomizationPanelProps {
  title?: string;
  children?: React.ReactNode;
}

function CustomizationPanelComponent({ title, children }: CustomizationPanelProps) {
  return (
    <View style={styles.container}>
      {title && <Text variant="headline" style={styles.title}>{title}</Text>}
      {children}
    </View>
  );
}

CustomizationPanelComponent.displayName = 'CustomizationPanel';
export const CustomizationPanel = memo(CustomizationPanelComponent);

const styles = StyleSheet.create((theme) => ({
  container: { backgroundColor: theme.colors.secondaryBackground, borderRadius: theme.radii.lg, padding: theme.spacing.cardPadding },
  title: { marginBottom: theme.spacing.p3 },
}));
