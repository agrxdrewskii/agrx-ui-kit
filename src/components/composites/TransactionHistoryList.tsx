// src/components/primitives/TransactionHistoryList.tsx
// Tier 0 Primitive - Transaction history list component

import { memo } from 'react';
import { View } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

export interface TransactionhistorylistProps<T> {
  children?: React.ReactNode;
  style?: ViewStyle;
  data: T[];
  renderItem: ({ item, index }: { item: T; index: number }) => React.ReactElement;
}

function TransactionHistoryListComponent<T>({
  children: _children,
  style,
  data,
  renderItem,
}: TransactionhistorylistProps<T>): React.JSX.Element {
  return (
    <View style={[styles.container, style]}>
      {data.map((dataItem, index) => renderItem({ item: dataItem, index }))}
    </View>
  );
}

TransactionHistoryListComponent.displayName = 'TransactionHistoryList';
export const TransactionHistoryList = memo(TransactionHistoryListComponent) as <T>(
  props: TransactionhistorylistProps<T>,
) => React.JSX.Element;

const styles = StyleSheet.create((theme) => ({
  container: {
    gap: theme.spacing.p2,
  },
}));
