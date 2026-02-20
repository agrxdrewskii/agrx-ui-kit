// src/components/primitives/Listitem.tsx
// Tier 0 Primitive - List item component

import { memo } from 'react';
import { View, type ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

export interface ListitemProps<T> {
  children?: React.ReactNode;
  style?: ViewStyle;
  data: T[];
  renderItem: ({ item, index }: { item: T; index: number }) => React.ReactElement;
  item?: T;
}

function ListitemComponent<T>({
  children: _children,
  style,
  data,
  renderItem,
}: ListitemProps<T>): React.JSX.Element {
  return (
    <View style={[styles.container, style]}>
      {data.map((dataItem, index) => renderItem({ item: dataItem, index }))}
    </View>
  );
}

ListitemComponent.displayName = 'Listitem';

export const Listitem = memo(ListitemComponent) as <T>(
  props: ListitemProps<T>,
) => React.JSX.Element;

const styles = StyleSheet.create((theme) => ({
  container: {
    paddingVertical: theme.spacing.p2,
  },
}));
