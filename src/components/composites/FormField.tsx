// src/components/composites/FormField.tsx
// Tier 1 Composite - Form field with label and input

import { memo } from 'react';
import { View } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Text, Input } from '../primitives';

export interface FormFieldProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  style?: ViewStyle;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad' | 'decimal-pad';
  secureTextEntry?: boolean;
  error?: boolean;
  required?: boolean;
  onSubmitEditing?: () => void;
}

function FormFieldComponent({
  label,
  value,
  onChangeText,
  placeholder,
  style,
  keyboardType = 'default',
  secureTextEntry = false,
  error = false,
  required = false,
  onSubmitEditing,
}: FormFieldProps): React.JSX.Element {
  return (
    <View style={[styles.container, style]}>
      <Text variant="headline" style={styles.label}>
        {label}
        {required && <Text style={styles.required}> *</Text>}
      </Text>
      <Input
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        keyboardType={keyboardType}
        secureTextEntry={secureTextEntry}
        error={error}
        onSubmitEditing={onSubmitEditing}
      />
    </View>
  );
}

FormFieldComponent.displayName = 'FormField';
export const FormField = memo(FormFieldComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    gap: theme.spacing.p1,
  },
  label: {
    marginBottom: theme.spacing.p1,
  },
  required: {
    color: theme.colors.loss,
  },
}));
