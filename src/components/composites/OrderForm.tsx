// src/components/primitives/OrderForm.tsx
// Tier 0 Primitive - Order form component

import { memo } from 'react';
import { View } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

export interface OrderformProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

function OrderFormComponent({ children, style }: OrderformProps): React.JSX.Element {
  return (
    <View style={[styles.container, style]}>
      {children}
    </View>
  );
}

OrderFormComponent.displayName = 'OrderForm';
export const OrderForm = memo(OrderFormComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    gap: theme.spacing.p3,
  },
}));
