// src/components/primitives/Errormessage.tsx
// Tier 0 Primitive — Error message display component

import React, { memo } from 'react';
import { View, type ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Text } from './Text';

export interface ErrormessageProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

function ErrormessageComponent({ children, style }: ErrormessageProps): React.JSX.Element {
  return (
    <View
      style={[styles.container, style]}
      accessibilityRole="alert"
    >
      <Text variant="headline" style={styles.text}>{children}</Text>
    </View>
  );
}

ErrormessageComponent.displayName = 'Errormessage';

export const Errormessage = memo(ErrormessageComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    padding: theme.spacing.p3,
    backgroundColor: theme.colors.lossSoft,
    borderRadius: theme.radii.md,
    borderWidth: 0.5,
    borderColor: theme.colors.loss,
  },
  text: {
    color: theme.colors.loss,
  },
}));
