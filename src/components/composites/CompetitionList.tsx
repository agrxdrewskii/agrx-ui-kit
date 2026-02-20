// src/components/primitives/CompetitionList.tsx
// Tier 0 Primitive - Competition list component

import { memo } from 'react';
import { View } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

export interface CompetitionlistProps<T> {
  children?: React.ReactNode;
  style?: ViewStyle;
  data: T[];
  renderItem: ({ item, index }: { item: T; index: number }) => React.ReactElement;
}

function CompetitionListComponent<T>({
  children: _children,
  style,
  data,
  renderItem,
}: CompetitionlistProps<T>): React.JSX.Element {
  return (
    <View style={[styles.container, style]}>
      {data.map((dataItem, index) => renderItem({ item: dataItem, index }))}
    </View>
  );
}

CompetitionListComponent.displayName = 'CompetitionList';
export const CompetitionList = memo(CompetitionListComponent) as <T>(
  props: CompetitionlistProps<T>,
) => React.JSX.Element;

const styles = StyleSheet.create((theme) => ({
  container: {
    gap: theme.spacing.p2,
  },
}));
