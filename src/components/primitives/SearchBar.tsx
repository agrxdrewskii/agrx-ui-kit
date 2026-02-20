// src/components/primitives/SearchBar.tsx
// Tier 0 Primitive — Themed search input with icon and clear button

import React, { memo, useCallback, useRef, useState } from 'react';
import { View, TextInput, Pressable } from 'react-native';
import type { ViewStyle, TextStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

export interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onClear?: () => void;
  onFocus?: () => void;
  onBlur?: () => void;
  onSubmitEditing?: () => void;
  autoFocus?: boolean;
  style?: ViewStyle;
}

function SearchBarComponent({
  value,
  onChangeText,
  placeholder = 'Search...',
  onClear,
  onFocus,
  onBlur,
  onSubmitEditing,
  autoFocus = false,
  style,
}: SearchBarProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const inputRef = useRef<TextInput>(null);
  const [focused, setFocused] = useState(false);

  const handleFocus = useCallback(() => {
    setFocused(true);
    onFocus?.();
  }, [onFocus]);

  const handleBlur = useCallback(() => {
    setFocused(false);
    onBlur?.();
  }, [onBlur]);

  const handleClear = useCallback(() => {
    onChangeText('');
    onClear?.();
    inputRef.current?.focus();
  }, [onChangeText, onClear]);

  return (
    <View
      style={[styles.container, focused && styles.focused, style]}
      accessibilityRole="search"
    >
      <Ionicons name="search" size={18} color={theme.colors.tertiaryLabel} />
      <TextInput
        ref={inputRef}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.tertiaryLabel}
        style={styles.input as TextStyle}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onSubmitEditing={onSubmitEditing}
        autoFocus={autoFocus}
        autoCorrect={false}
        autoCapitalize="none"
        returnKeyType="search"
        accessibilityLabel={placeholder}
      />
      {value.length > 0 && (
        <Pressable
          onPress={handleClear}
          accessibilityLabel="Clear search"
          accessibilityRole="button"
          hitSlop={8}
        >
          <Ionicons name="close-circle" size={18} color={theme.colors.tertiaryLabel} />
        </Pressable>
      )}
    </View>
  );
}

SearchBarComponent.displayName = 'SearchBar';

export const SearchBar = memo(SearchBarComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.inputBackground,
    borderRadius: theme.radii.md,
    paddingHorizontal: theme.spacing.p3,
    height: 40,
    gap: theme.spacing.p2,
    borderWidth: 0.5,
    borderColor: theme.colors.inputBorder,
  },
  focused: {
    borderColor: theme.colors.focusBorder,
  },
  input: {
    flex: 1,
    color: theme.colors.label,
    ...theme.typography.body,
    paddingVertical: 0,
    height: '100%',
  },
}));
