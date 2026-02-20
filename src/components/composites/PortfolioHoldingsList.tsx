// src/components/composites/PortfolioHoldingsList.tsx
// Tier 1 Composite - Portfolio holdings list

import { memo } from 'react';
import { View } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Listitem } from '../primitives';

export interface PortfolioholdingslistProps<T> {
  children?: React.ReactNode;
  style?: ViewStyle;
  data: T[];
  renderItem: ({ item, index }: { item: T; index: number }) => React.ReactElement;
}

function PortfolioHoldingsListComponent<T>({
  children: _children,
  style,
  data,
  renderItem,
}: PortfolioholdingslistProps<T>): React.JSX.Element {
  return (
    <View style={[styles.container, style]}>
      <Listitem data={data} renderItem={renderItem} />
    </View>
  );
}

PortfolioHoldingsListComponent.displayName = 'PortfolioHoldingsList';
export const PortfolioHoldingsList = memo(PortfolioHoldingsListComponent) as <T>(
  props: PortfolioholdingslistProps<T>,
) => React.JSX.Element;

const styles = StyleSheet.create((theme) => ({
  container: {
    gap: theme.spacing.p2,
  },
}));
