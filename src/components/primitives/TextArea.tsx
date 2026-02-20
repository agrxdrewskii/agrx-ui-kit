// src/components/primitives/TextArea.tsx
// Tier 0 Primitive — Multi-line text input with auto-grow

import React, { memo, useCallback, useState } from 'react';
import { View, TextInput } from 'react-native';
import type { ViewStyle, TextStyle, NativeSyntheticEvent, TextInputContentSizeChangeEventData } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text } from './Text';

export interface TextAreaProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  label?: string;
  helperText?: string;
  error?: boolean;
  maxLength?: number;
  numberOfLines?: number;
  autoGrow?: boolean;
  editable?: boolean;
  style?: ViewStyle;
  accessibilityLabel?: string;
}

function TextAreaComponent({
  value,
  onChangeText,
  placeholder,
  label,
  helperText,
  error = false,
  maxLength,
  numberOfLines = 4,
  autoGrow = true,
  editable = true,
  style,
  accessibilityLabel,
}: TextAreaProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const [focused, setFocused] = useState(false);
  const [height, setHeight] = useState<number | undefined>(undefined);

  const minHeight = numberOfLines * 20 + 24; // approximate: lineHeight * lines + padding

  const handleContentSizeChange = useCallback(
    (e: NativeSyntheticEvent<TextInputContentSizeChangeEventData>) => {
      if (autoGrow) {
        setHeight(Math.max(minHeight, e.nativeEvent.contentSize.height + 24));
      }
    },
    [autoGrow, minHeight],
  );

  const handleFocus = useCallback(() => setFocused(true), []);
  const handleBlur = useCallback(() => setFocused(false), []);

  return (
    <View style={style}>
      {label && (
        <Text variant="subhead" style={styles.label}>{label}</Text>
      )}
      <View
        style={[
          styles.container,
          { minHeight },
          autoGrow && height != null && { height },
          focused && styles.focused,
          error && styles.error,
          !editable && styles.disabled,
        ]}
      >
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={theme.colors.tertiaryLabel}
          style={[styles.input as TextStyle, { minHeight: minHeight - 24 }]}
          multiline
          numberOfLines={numberOfLines}
          maxLength={maxLength}
          editable={editable}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onContentSizeChange={handleContentSizeChange}
          textAlignVertical="top"
          accessibilityLabel={accessibilityLabel ?? label ?? placeholder}
          accessibilityRole="text"
          accessibilityState={{ disabled: !editable }}
        />
      </View>
      <View style={styles.footer}>
        {helperText && (
          <Text variant="caption1" style={error ? styles.errorText : styles.helperText}>
            {helperText}
          </Text>
        )}
        {maxLength != null && (
          <Text variant="caption2" style={styles.counter}>
            {value.length}/{maxLength}
          </Text>
        )}
      </View>
    </View>
  );
}

TextAreaComponent.displayName = 'TextArea';

export const TextArea = memo(TextAreaComponent);

const styles = StyleSheet.create((theme) => ({
  label: {
    color: theme.colors.secondaryLabel,
    marginBottom: theme.spacing.p1,
  },
  container: {
    backgroundColor: theme.colors.inputBackground,
    borderRadius: theme.radii.md,
    borderWidth: 0.5,
    borderColor: theme.colors.inputBorder,
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p3,
  },
  focused: {
    borderColor: theme.colors.focusBorder,
  },
  error: {
    borderColor: theme.colors.loss,
    backgroundColor: theme.colors.lossTint,
  },
  disabled: {
    opacity: 0.5,
  },
  input: {
    color: theme.colors.label,
    ...theme.typography.body,
    padding: 0,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: theme.spacing.p1,
  },
  helperText: {
    color: theme.colors.tertiaryLabel,
  },
  errorText: {
    color: theme.colors.loss,
  },
  counter: {
    color: theme.colors.tertiaryLabel,
    fontFamily: theme.fontFamily.mono,
    marginLeft: 'auto',
  },
}));
