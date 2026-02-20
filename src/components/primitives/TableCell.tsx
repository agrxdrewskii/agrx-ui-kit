// src/components/primitives/Tablecell.tsx
// Tier 0 Primitive — Table cell component

import React, { memo } from 'react';
import { View, Pressable, type ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

export interface TablecellProps {
  children: React.ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
}

function TablecellComponent({ children, style, onPress }: TablecellProps): React.JSX.Element {
  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
      >
        <View style={[styles.container, style]}>
          {children}
        </View>
      </Pressable>
    );
  }

  return (
    <View style={[styles.container, style]}>
      {children}
    </View>
  );
}

TablecellComponent.displayName = 'Tablecell';

export const Tablecell = memo(TablecellComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    padding: theme.spacing.p3,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.separator,
  },
}));
