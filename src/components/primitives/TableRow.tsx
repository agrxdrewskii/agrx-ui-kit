// src/components/primitives/Tablerow.tsx
// Tier 0 Primitive — Table row component

import React, { memo } from 'react';
import { View, Pressable, type ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

export interface TablerowProps {
  children: React.ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
}

function TablerowComponent({ children, style, onPress }: TablerowProps): React.JSX.Element {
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

TablerowComponent.displayName = 'Tablerow';

export const Tablerow = memo(TablerowComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    paddingVertical: theme.spacing.p3,
    paddingHorizontal: theme.spacing.p4,
    backgroundColor: 'transparent',
  },
}));
