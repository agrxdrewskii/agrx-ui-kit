// src/components/primitives/Input.tsx
// Tier 0 Primitive — Input field with focus, error, and disabled states
// Compound component: Input, Input.Label, Input.Field, Input.Icon, Input.HelperText, Input.ErrorText
// Backward compat: monolithic props API still works (label, helperText, error, leftIcon, rightIcon)

import React, { memo, useState, useCallback, createContext, useContext } from 'react';
import { TextInput, View } from 'react-native';
import type { ViewStyle, TextStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text } from './Text';

// ── Context ─────────────────────────────────────────────────────────────────

interface InputContextValue {
  focused: boolean;
  error: boolean;
  editable: boolean;
  setFocused: (v: boolean) => void;
}

const InputContext = createContext<InputContextValue>({
  focused: false,
  error: false,
  editable: true,
  setFocused: () => {},
});

// ── Sub-components ──────────────────────────────────────────────────────────

interface InputLabelProps {
  children: string;
}

const InputLabel = memo(function InputLabel({ children }: InputLabelProps): React.JSX.Element {
  return <Text variant="subhead" style={styles.label}>{children}</Text>;
});
InputLabel.displayName = 'Input.Label';

interface InputFieldProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad' | 'decimal-pad';
  secureTextEntry?: boolean;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  autoFocus?: boolean;
  onSubmitEditing?: () => void;
  accessibilityLabel?: string;
}

const InputField = memo(function InputField({
  value,
  onChangeText,
  placeholder,
  keyboardType = 'default',
  secureTextEntry = false,
  autoCapitalize = 'sentences',
  autoFocus = false,
  onSubmitEditing,
  accessibilityLabel,
}: InputFieldProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const ctx = useContext(InputContext);

  const handleFocus = useCallback(() => ctx.setFocused(true), [ctx]);
  const handleBlur = useCallback(() => ctx.setFocused(false), [ctx]);

  return (
    <TextInput
      style={styles.input as TextStyle}
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={theme.colors.tertiaryLabel}
      keyboardType={keyboardType}
      secureTextEntry={secureTextEntry}
      autoCapitalize={autoCapitalize}
      autoFocus={autoFocus}
      editable={ctx.editable}
      onSubmitEditing={onSubmitEditing}
      onFocus={handleFocus}
      onBlur={handleBlur}
      accessibilityLabel={accessibilityLabel ?? placeholder}
      accessibilityRole="text"
      accessibilityState={{ disabled: !ctx.editable }}
    />
  );
});
InputField.displayName = 'Input.Field';

interface InputIconProps {
  children: React.ReactNode;
  position?: 'left' | 'right';
}

const InputIcon = memo(function InputIcon({ children, position = 'left' }: InputIconProps): React.JSX.Element {
  return <View style={position === 'left' ? styles.iconLeft : styles.iconRight}>{children}</View>;
});
InputIcon.displayName = 'Input.Icon';

interface InputHelperTextProps {
  children: string;
}

const InputHelperText = memo(function InputHelperText({ children }: InputHelperTextProps): React.JSX.Element {
  return <Text variant="caption1" style={styles.helperText}>{children}</Text>;
});
InputHelperText.displayName = 'Input.HelperText';

interface InputErrorTextProps {
  children: string;
}

const InputErrorText = memo(function InputErrorText({ children }: InputErrorTextProps): React.JSX.Element {
  return <Text variant="caption1" style={styles.errorText}>{children}</Text>;
});
InputErrorText.displayName = 'Input.ErrorText';

// ── Main component ──────────────────────────────────────────────────────────

export interface InputProps {
  // Compound mode: children contain sub-components
  children?: React.ReactNode;
  error?: boolean;
  editable?: boolean;
  style?: ViewStyle;

  // ── Legacy monolithic props (backward compat) ──
  value?: string;
  onChangeText?: (text: string) => void;
  placeholder?: string;
  label?: string;
  helperText?: string;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad' | 'decimal-pad';
  secureTextEntry?: boolean;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  autoFocus?: boolean;
  onSubmitEditing?: () => void;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

function InputComponent(props: InputProps): React.JSX.Element {
  const {
    children,
    error = false,
    editable = true,
    style,
    // Legacy props
    value,
    onChangeText,
    placeholder,
    label,
    helperText,
    keyboardType,
    secureTextEntry,
    autoCapitalize,
    autoFocus,
    onSubmitEditing,
    leftIcon,
    rightIcon,
  } = props;

  const [focused, setFocused] = useState(false);
  const { theme } = useUnistyles();

  const ctx: InputContextValue = { focused, error, editable, setFocused };

  // Legacy monolithic mode: value + onChangeText passed directly
  const isLegacy = value !== undefined && onChangeText !== undefined;

  // Legacy focus handlers
  const handleFocus = useCallback(() => setFocused(true), []);
  const handleBlur = useCallback(() => setFocused(false), []);

  return (
    <InputContext.Provider value={ctx}>
      <View style={style}>
        {/* Label: compound children provide their own, legacy uses prop */}
        {isLegacy && label && <InputLabel>{label}</InputLabel>}

        {/* Field container */}
        <View
          style={[
            styles.container,
            focused && styles.focusedContainer,
            error && styles.errorContainer,
            !editable && styles.disabledContainer,
          ]}
        >
          {isLegacy ? (
            <>
              {leftIcon && <View style={styles.iconLeft}>{leftIcon}</View>}
              <TextInput
                style={styles.input as TextStyle}
                value={value}
                onChangeText={onChangeText}
                placeholder={placeholder}
                placeholderTextColor={theme.colors.tertiaryLabel}
                keyboardType={keyboardType}
                secureTextEntry={secureTextEntry}
                autoCapitalize={autoCapitalize}
                autoFocus={autoFocus}
                editable={editable}
                onSubmitEditing={onSubmitEditing}
                onFocus={handleFocus}
                onBlur={handleBlur}
                accessibilityLabel={label ?? placeholder}
                accessibilityRole="text"
                accessibilityState={{ disabled: !editable }}
              />
              {rightIcon && <View style={styles.iconRight}>{rightIcon}</View>}
            </>
          ) : (
            children
          )}
        </View>

        {/* Helper text: legacy uses prop */}
        {isLegacy && helperText && (
          <Text variant="caption1" style={error ? styles.errorText : styles.helperText}>
            {helperText}
          </Text>
        )}
      </View>
    </InputContext.Provider>
  );
}

InputComponent.displayName = 'Input';

// ── Compound export ─────────────────────────────────────────────────────────

export const Input = Object.assign(memo(InputComponent), {
  Label: InputLabel,
  Field: InputField,
  Icon: InputIcon,
  HelperText: InputHelperText,
  ErrorText: InputErrorText,
});

// ── Styles ──────────────────────────────────────────────────────────────────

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
    height: 52,
    paddingHorizontal: theme.spacing.p4,
    flexDirection: 'row',
    alignItems: 'center',
  },
  focusedContainer: {
    borderColor: theme.colors.focusBorder,
  },
  errorContainer: {
    borderColor: theme.colors.loss,
    backgroundColor: theme.colors.lossTint,
  },
  disabledContainer: {
    opacity: 0.5,
  },
  input: {
    flex: 1,
    color: theme.colors.label,
    ...theme.typography.body,
    height: '100%',
  },
  iconLeft: {
    marginRight: theme.spacing.p2,
  },
  iconRight: {
    marginLeft: theme.spacing.p2,
  },
  helperText: {
    color: theme.colors.tertiaryLabel,
    marginTop: theme.spacing.p1,
  },
  errorText: {
    color: theme.colors.loss,
    marginTop: theme.spacing.p1,
  },
}));
