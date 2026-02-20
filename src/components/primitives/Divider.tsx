// src/components/primitives/Divider.tsx
// Tier 0 Primitive — Thin separator line using theme separator color

import React, { memo } from 'react';
import { View, Platform, type ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

export interface DividerProps {
  style?: ViewStyle;
  inset?: boolean;
  bold?: boolean;
}

function DividerComponent({ style, inset = false, bold = false }: DividerProps): React.JSX.Element {
  return <View style={[styles.line, bold && styles.bold, inset && styles.inset, style]} />;
}

DividerComponent.displayName = 'Divider';

export const Divider = memo(DividerComponent);

const styles = StyleSheet.create((theme) => ({
  line: {
    height: Platform.OS === 'ios' ? StyleSheet.hairlineWidth : 0.5,
    backgroundColor: theme.colors.separator,
  },
  bold: {
    backgroundColor: theme.colors.separatorBold,
    height: 1,
  },
  inset: {
    marginLeft: theme.spacing.p4,
  },
}));
