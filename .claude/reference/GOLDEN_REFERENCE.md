# Golden Reference (v7 — Production Grade)

This document is the single source of truth for the AGRX app's UI/UX, reflecting our **production-grade standards** for performance, accessibility, and state handling, all within the Treva-inspired aesthetic.

## Core Principles (v3)

1.  **Vibrant & Modern:** Use the Bright Azure accent for primary actions.
2.  **Depth via Glassmorphism:** Primary containers use `GlassCard`.
3.  **Performance by Default:** Memoize components, stabilize callbacks, use `FlashList`.
4.  **Accessible by Default:** All interactive elements have accessibility props.

## Verified Code Patterns (v3)

### Pattern 1: Production-Grade Screen with FlashList

This is the new standard for any screen displaying a list of data.

```tsx
// app/my-list-screen.tsx
import React, { memo, useCallback } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { FlashList, type ListRenderItemInfo } from '@shopify/flash-list';
import { MyListItem, LoadingState, EmptyState, ErrorState } from '@/components/composites';
import { useMyData } from '@/hooks';

// 1. Define the data type
interface MyDataItem {
  id: string;
  // ...other properties
}

// 2. Create a stable key extractor function
const keyExtractor = (item: MyDataItem) => item.id;

// 3. Create a memoized render item component
const RenderItem = memo(({ item }: { item: MyDataItem }) => (
  <MyListItem item={item} />
));
RenderItem.displayName = 'RenderItem'; // Add displayName

// 4. Main screen component
export default function MyListScreen() {
  const { data, isLoading, isError } = useMyData();

  // 5. Handle loading and error states
  if (isLoading) return <LoadingState />;
  if (isError) return <ErrorState />;

  // 6. Memoize the renderItem function
  const renderListItem = useCallback(({ item }: ListRenderItemInfo<MyDataItem>) => (
    <RenderItem item={item} />
  ), []);

  return (
    <View style={styles.container}>
      <FlashList
        data={data}
        renderItem={renderListItem}
        keyExtractor={keyExtractor}
        estimatedItemSize={80} // CRITICAL: Provide an accurate estimate
        ListEmptyComponent={EmptyState}
      />
    </View>
  );
}

const styles = StyleSheet.create(theme => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
}));
```

### Pattern 2: Production-Grade Composite Component

```tsx
// src/components/composites/MyListItem.tsx
import React, { memo } from 'react';
import { Pressable } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Text, GlassCard } from '../primitives';

export interface MyListItemProps {
  item: { id: string; name: string };
  onPress: (id: string) => void;
}

function MyListItem({ item, onPress }: MyListItemProps) {
  return (
    <Pressable
      onPress={() => onPress(item.id)}
      accessibilityLabel={`View details for ${item.name}`}
      accessibilityRole="button"
    >
      <GlassCard style={styles.card}>
        <Text variant="body">{item.name}</Text>
      </GlassCard>
    </Pressable>
  );
}

MyListItem.displayName = 'MyListItem';

export default memo(MyListItem);

const styles = StyleSheet.create(theme => ({
  card: {
    padding: theme.spacing.cardPadding,
  },
}));
```

## Valid Token Quick Reference

*Unchanged from v5.*


### Pattern 3: Screen with ScreenContainer (Responsive)

The standard way to build a screen with safe area handling and responsive padding.

```tsx
// app/my-screen.tsx
import React from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { ScreenContainer } from '@/components/layouts';
import { Text } from '@/components/primitives';

export default function MyScreen() {
  return (
    <ScreenContainer scroll tabBarOffset>
      <View style={styles.section}>
        <Text variant="title2">Section Title</Text>
        <Text variant="body">Content here</Text>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create((theme) => ({
  section: {
    gap: theme.spacing.componentGap,
  },
}));
```

### Pattern 4: FlashList Screen with Responsive Padding

For screens using FlashList (which can't be wrapped in ScreenContainer's ScrollView):

```tsx
// app/my-list-screen.tsx
import React, { useCallback } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { FlashList } from '@shopify/flash-list';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useResponsiveValue } from '@/hooks/useResponsiveValue';
import { responsiveScreenPx } from '@/theme/responsive';
import { TAB_BAR_TOTAL_HEIGHT } from '@/components/navigation/FloatingTabBar';

export default function MyListScreen() {
  const insets = useSafeAreaInsets();
  const screenPx = useResponsiveValue(responsiveScreenPx);

  return (
    <View style={styles.root}>
      <FlashList
        data={items}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        estimatedItemSize={80}
        contentContainerStyle={{
          paddingTop: insets.top + 16,
          paddingBottom: TAB_BAR_TOTAL_HEIGHT + insets.bottom + 16,
          paddingHorizontal: screenPx,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
}));
```

### Pattern 5: Using Size Tokens

Always use `theme.sizes.*` for component dimensions instead of hardcoded numbers:

```tsx
const styles = StyleSheet.create((theme) => ({
  // Avatars
  avatar: {
    width: theme.sizes.avatarMd,    // 40
    height: theme.sizes.avatarMd,
    borderRadius: theme.radii.full,
  },
  // Icon containers
  iconContainer: {
    width: theme.sizes.iconLg,      // 24
    height: theme.sizes.iconLg,
  },
  // Touch targets (Apple HIG minimum)
  touchArea: {
    width: theme.sizes.touchTarget,  // 44
    height: theme.sizes.touchTarget,
  },
  // Sparklines
  sparkline: {
    width: theme.sizes.sparklineWidth,   // 56
    height: theme.sizes.sparklineHeight, // 32
  },
  // Status dots
  dot: {
    width: theme.sizes.statusDot,   // 6
    height: theme.sizes.statusDot,
    borderRadius: theme.sizes.statusDot / 2,
  },
}));
```

## Semantic Spacing Quick Reference

| Intent | Token | Value |
|--------|-------|-------|
| Screen horizontal padding | `theme.spacing.screenPx` | 20 |
| Card internal padding | `theme.spacing.cardPadding` | 16 |
| Gap between major sections | `theme.spacing.sectionGap` | 32 |
| Gap between sibling components | `theme.spacing.componentGap` | 12 |
| List row vertical padding | `theme.spacing.listItemPy` | 12 |
| Sub-grid tight padding | `theme.spacing.p0_5` | 2 |

## Breakpoints

| Name | Min width | Use case |
|------|-----------|----------|
| `compact` | 0 | Phones |
| `regular` | 768 | Tablets, split-view |
| `expanded` | 1024 | Desktop, large tablets landscape |

Use `useResponsiveValue()` for one-off responsive values, or `rt.breakpoint` in stylesheets.
