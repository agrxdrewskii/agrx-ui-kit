// src/components/primitives/Table.tsx
// Tier 0 Primitive — Table container

import React, { memo } from 'react';
import { View, Pressable, type ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

export interface TableProps {
  children: React.ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
}

function TableComponent({ children, style, onPress }: TableProps): React.JSX.Element {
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

TableComponent.displayName = 'Table';

export const Table = memo(TableComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    backgroundColor: theme.colors.secondaryBackground,
    borderRadius: theme.radii.md,
    borderWidth: 0.5,
    borderColor: theme.colors.cardBorder,
  },
}));
