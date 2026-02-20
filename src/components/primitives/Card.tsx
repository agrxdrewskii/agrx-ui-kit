// src/components/primitives/Card.tsx
// Tier 0 Primitive — Solid card container (use GlassCard for glassmorphism)
// This is a simpler alternative to GlassCard — opaque bg, standard border, no blur.

import React, { memo } from 'react';
import { View, type ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

export interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

function CardComponent({ children, style }: CardProps): React.JSX.Element {
  return <View style={[styles.container, style]}>{children}</View>;
}

CardComponent.displayName = 'Card';

export const Card = memo(CardComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    backgroundColor: theme.colors.secondaryBackground,
    borderRadius: theme.radii.lg,
    padding: theme.spacing.cardPadding,
    borderWidth: 0.5,
    borderColor: theme.colors.cardBorder,
  },
}));
