// src/components/primitives/HorizontalList.tsx
// Tier 0 Primitive — Horizontal scrolling list (FlashList-based)

import { memo } from 'react';
import { type ViewStyle } from 'react-native';
import { FlashList } from '@shopify/flash-list';

export interface HorizontalListProps<T> {
  data: readonly T[];
  renderItem: (info: { item: T; index: number }) => React.ReactElement;
  contentContainerStyle?: ViewStyle;
  keyExtractor?: (item: T, index: number) => string;
  showsHorizontalScrollIndicator?: boolean;
}

function HorizontalListComponent<T>({
  data,
  renderItem,
  contentContainerStyle,
  keyExtractor,
  showsHorizontalScrollIndicator = false,
}: HorizontalListProps<T>): React.JSX.Element {
  return (
    <FlashList
      data={data}
      renderItem={renderItem}
      horizontal
      showsHorizontalScrollIndicator={showsHorizontalScrollIndicator}
      contentContainerStyle={contentContainerStyle}
      keyExtractor={keyExtractor}
    />
  );
}

HorizontalListComponent.displayName = 'HorizontalList';

export const HorizontalList = memo(HorizontalListComponent) as typeof HorizontalListComponent;
