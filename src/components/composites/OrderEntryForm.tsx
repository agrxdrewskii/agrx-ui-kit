// src/components/composites/OrderEntryForm.tsx
// Tier 1 Composite - Order entry form

import React, { memo, useCallback } from 'react';
import { View } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Button, GlassCard, Input, Stepper, Text, Toggle, Badge } from '../primitives';

export interface OrderentryformProps {
  children?: React.ReactNode;
  style?: ViewStyle;
  onSubmit?: (order: { symbol: string; quantity: number; orderType: 'market' | 'limit' }) => void;
}

function OrderEntryFormComponent({ children, style: _style, onSubmit }: OrderentryformProps): React.JSX.Element {
  const [symbol, setSymbol] = React.useState('');
  const [quantity, _setQuantity] = React.useState(1);
  const [orderType, setOrderType] = React.useState<'market' | 'limit'>('market');
  const [orderValid, setOrderValid] = React.useState(false);

  const handleSubmit = useCallback(() => {
    if (symbol && orderValid) {
      onSubmit?.({ symbol, quantity, orderType });
    }
  }, [symbol, orderValid, onSubmit, quantity, orderType]);

  const handleSelectMarket = useCallback(() => setOrderType('market'), []);
  const handleSelectLimit = useCallback(() => setOrderType('limit'), []);
  const handleLimitPriceChange = useCallback((text: string) => {
    setOrderType((currentType) => {
      if (currentType === 'limit') {
        setOrderValid(parseFloat(text) > 0);
      }
      return currentType;
    });
  }, []);

  return (
    <GlassCard style={styles.card}>
      <Text variant="title3">Place Order</Text>
      <View style={styles.form}>
        <Input
          label="Symbol"
          value={symbol}
          onChangeText={setSymbol}
          placeholder="AAPL"
        />
        <View style={styles.row}>
          <Stepper value={quantity} max={1000} />
          <Text variant="title3">Quantity</Text>
        </View>
        <View style={styles.row}>
          <Toggle
            active={orderType === 'market'}
            onPress={handleSelectMarket}
          >
            <Text>Market</Text>
          </Toggle>
          <Toggle
            active={orderType === 'limit'}
            onPress={handleSelectLimit}
          >
            <Text>Limit</Text>
          </Toggle>
        </View>
        <Input
          label="Limit Price"
          value={orderType === 'limit' ? '150.00' : ''}
          onChangeText={handleLimitPriceChange}
          placeholder="0.00"
        />
      </View>
      <View style={styles.footer}>
        <Badge variant={orderValid ? 'gain' : 'neutral'}>
          Est. Total: {orderValid ? '$150.25' : '---'}
        </Badge>
        <Button variant="filled" onPress={handleSubmit} disabled={!orderValid}>
          Review Order
        </Button>
      </View>
      {children}
    </GlassCard>
  );
}

OrderEntryFormComponent.displayName = 'OrderEntryForm';
export const OrderEntryForm = memo(OrderEntryFormComponent);

const styles = StyleSheet.create((theme) => ({
  card: {
    padding: theme.spacing.cardPadding,
  },
  form: {
    gap: theme.spacing.p3,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: theme.spacing.p4,
    paddingTop: theme.spacing.p3,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.separator,
  },
}));
