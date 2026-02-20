// src/components/primitives/Numerickeypad.tsx
// Tier 0 Primitive — Numeric keypad grid

import React, { memo, useCallback } from 'react';
import { View, Pressable, type ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { sizes } from '../../theme/tokens/sizes';
import { Text } from './Text';

export interface NumerickeypadProps {
  children?: React.ReactNode;
  style?: ViewStyle;
  onKeyPress?: (value: string) => void;
}

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', '⌫'];

function NumerickeypadComponent({
  children: _children,
  style,
  onKeyPress,
}: NumerickeypadProps): React.JSX.Element {
  const handleKeyPress = useCallback(
    (key: string) => {
      onKeyPress?.(key);
    },
    [onKeyPress],
  );

  return (
    <View style={[styles.container, style]}>
      {KEYS.map((key) => (
        <Pressable
          key={key}
          onPress={() => handleKeyPress(key)}
          accessibilityRole="button"
          accessibilityLabel={key === '⌫' ? 'Delete' : key}
          style={styles.key}
        >
          <Text variant="title3" style={styles.keyText}>
            {key}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

NumerickeypadComponent.displayName = 'Numerickeypad';

export const Numerickeypad = memo(NumerickeypadComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.p2,
    padding: theme.spacing.p3,
    backgroundColor: theme.colors.secondaryBackground,
    borderRadius: theme.radii.lg,
  },
  key: {
    width: sizes.keypadButton,
    height: sizes.keypadButtonHeight,
    backgroundColor: theme.colors.secondaryBackground,
    borderRadius: theme.radii.md,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 0.5,
    borderColor: theme.colors.separator,
  },
  keyText: {
    color: theme.colors.label,
  },
}));
