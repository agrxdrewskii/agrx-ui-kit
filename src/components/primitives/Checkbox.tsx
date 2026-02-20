// src/components/primitives/Checkbox.tsx
// Tier 0 Primitive — Checkbox with checked/unchecked states

import React, { memo, useCallback } from 'react';
import { View, Pressable } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { sizes } from '../../theme/tokens/sizes';

export interface CheckboxProps {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  label?: string;
  style?: object;
}

function CheckboxComponent({
  checked = false,
  onCheckedChange,
  disabled = false,
  label,
  style,
}: CheckboxProps): React.JSX.Element {
  const handlePress = useCallback(() => {
    if (!disabled) {
      onCheckedChange?.(!checked);
    }
  }, [disabled, onCheckedChange, checked]);

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled}
      style={[styles.container, style]}
      accessibilityRole="checkbox"
      accessibilityState={{ checked, disabled }}
      accessibilityLabel={label ?? (checked ? 'Checked' : 'Unchecked')}
    >
      <View style={[styles.box, checked && styles.boxChecked]}>
        {checked && <View style={styles.checkmark} />}
      </View>
    </Pressable>
  );
}

CheckboxComponent.displayName = 'Checkbox';

export const Checkbox = memo(CheckboxComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    width: sizes.iconLg,
    height: sizes.iconLg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  box: {
    width: sizes.iconMd + 2,
    height: sizes.iconMd + 2,
    borderRadius: theme.radii.sm,
    borderWidth: 2,
    borderColor: theme.colors.separator,
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
  },
  boxChecked: {
    borderColor: theme.colors.accent,
    backgroundColor: theme.colors.accent,
  },
  checkmark: {
    width: sizes.iconXs,
    height: sizes.iconXs,
    borderBottomWidth: 2,
    borderLeftWidth: 2,
    borderColor: theme.colors.accentButtonText,
    transform: [{ rotate: '-45deg' }, { translateX: 2 }, { translateY: -2 }],
  },
}));
