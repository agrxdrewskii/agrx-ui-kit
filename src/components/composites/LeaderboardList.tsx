// src/components/primitives/LeaderboardList.tsx
// Tier 0 Primitive - Leaderboard list component

import { memo } from 'react';
import { View } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

export interface LeaderboardlistProps<T> {
  children?: React.ReactNode;
  style?: ViewStyle;
  data: T[];
  renderItem: ({ item, index }: { item: T; index: number }) => React.ReactElement;
}

function LeaderboardListComponent<T>({
  children: _children,
  style,
  data,
  renderItem,
}: LeaderboardlistProps<T>): React.JSX.Element {
  return (
    <View style={[styles.container, style]}>
      {data.map((dataItem, index) => renderItem({ item: dataItem, index }))}
    </View>
  );
}

LeaderboardListComponent.displayName = 'LeaderboardList';
export const LeaderboardList = memo(LeaderboardListComponent) as <T>(
  props: LeaderboardlistProps<T>,
) => React.JSX.Element;

const styles = StyleSheet.create((theme) => ({
  container: {
    gap: theme.spacing.p2,
  },
}));
