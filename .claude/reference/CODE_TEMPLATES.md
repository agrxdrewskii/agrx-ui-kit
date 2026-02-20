# AGRX Code Templates (v4 — Production Grade)

Copy and paste these templates to ensure 100% consistency with the AGRX design system and our new production-grade standards for performance and accessibility.

---

## Template 1: Production-Grade Primitive Component

Use this for simple, reusable components. It now includes `memo`, `displayName`, and accessibility props by default.

```tsx
// src/components/primitives/MyPrimitive.tsx
import React, { memo } from 'react';
import { Pressable, View } from 'react-native';
import { StyleSheet, UnistylesVariants } from 'react-native-unistyles';

// 1. Define the stylesheet with variants
const styles = StyleSheet.create(theme => ({
  container: {
    // Base styles
    variants: {
      // Variant groups
    },
  },
}));

// 2. Infer variant props
type MyPrimitiveVariants = UnistylesVariants<typeof styles>;

// 3. Define component props
export interface MyPrimitiveProps extends MyPrimitiveVariants {
  onPress: () => void;
  accessibilityLabel: string;
}

// 4. Implement the component
function MyPrimitive({ onPress, accessibilityLabel, ...variants }: MyPrimitiveProps) {
  const { container } = styles.useVariants(variants);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [container, pressed && styles.pressed]} // Add pressed state
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="button"
    >
      {/* Content */}
    </Pressable>
  );
}

// 5. Add a displayName for debugging
MyPrimitive.displayName = 'MyPrimitive';

// 6. Export the memoized component
export default memo(MyPrimitive);
```

---

## Template 2: Production-Grade Composite Component

This template now includes `memo`, `displayName`, and stable callbacks with `useCallback`.

```tsx
// src/components/composites/MyComposite.tsx
import React, { memo, useCallback } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Text, Button } from '../primitives';

export interface MyCompositeProps {
  title: string;
  onAction: (id: string) => void;
}

function MyComposite({ title, onAction }: MyCompositeProps) {
  // 1. Create stable callbacks for event handlers
  const handlePress = useCallback(() => {
    onAction('some-id');
  }, [onAction]);

  return (
    <View style={styles.container}>
      <Text variant="headline">{title}</Text>
      <Button onPress={handlePress} accessibilityLabel={`Action for ${title}`}>
        Action
      </Button>
    </View>
  );
}

MyComposite.displayName = 'MyComposite';

export default memo(MyComposite);

const styles = StyleSheet.create(theme => ({
  container: {
    gap: theme.spacing.componentGap,
  },
}));
```

---

## Template 3: Production-Grade Screen with FlashList

This template now uses `@shopify/flash-list` for superior performance and includes patterns for memoized render items and stable key extractors.

```tsx
// app/my-list-screen.tsx
import React, { memo, useCallback } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { FlashList, type ListRenderItemInfo } from '@shopify/flash-list';
import { MyListItem } from '@/components/composites';
import { useMyData } from '@/hooks';

// 1. Define the data type
interface MyDataItem {
  id: string;
  // ...other properties
}

// 2. Create a stable key extractor function
const keyExtractor = (item: MyDataItem) => item.id;

// 3. Create a memoized render item component
const renderItem = ({ item }: ListRenderItemInfo<MyDataItem>) => (
  <MyListItem item={item} />
);

export default function MyListScreen() {
  const { data, isLoading, isError } = useMyData();

  // Handle loading and error states
  if (isLoading) return <LoadingState />;
  if (isError) return <ErrorState />;

  return (
    <View style={styles.container}>
      <FlashList
        data={data}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        estimatedItemSize={80} // CRITICAL: Provide an accurate estimate
        ListEmptyComponent={<EmptyState />}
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

---

## Template 4: Screen with ScreenContainer

Use this for any screen that needs safe area handling, responsive padding, and optional scroll.

```tsx
// app/my-screen.tsx
import React from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { ScreenContainer } from '@/components/layouts';
import { Text, GlassCard } from '@/components/primitives';

export default function MyScreen() {
  return (
    <ScreenContainer scroll tabBarOffset>
      <Text variant="title2" style={styles.heading}>My Screen</Text>

      <GlassCard>
        <Text variant="body">Card content with automatic cardPadding</Text>
      </GlassCard>

      <View style={styles.section}>
        <Text variant="headline">Section</Text>
        <Text variant="body">Section content</Text>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create((theme) => ({
  heading: {
    color: theme.colors.headingPrimary,
    marginBottom: theme.spacing.componentGap,
  },
  section: {
    gap: theme.spacing.componentGap,
    marginTop: theme.spacing.sectionGap,
  },
}));
```

---

## Template 5: FlashList Screen with Responsive Padding

Use this when you need FlashList (can't use ScreenContainer's ScrollView).

```tsx
// app/my-list-screen.tsx
import React, { memo, useCallback } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { FlashList, type ListRenderItemInfo } from '@shopify/flash-list';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useResponsiveValue } from '@/hooks/useResponsiveValue';
import { responsiveScreenPx } from '@/theme/responsive';
import { TAB_BAR_TOTAL_HEIGHT } from '@/components/navigation/FloatingTabBar';
import { ScreenBackground } from '@/components/primitives/ScreenBackground';

interface MyItem {
  id: string;
  title: string;
}

const keyExtractor = (item: MyItem) => item.id;

export default function MyListScreen() {
  const insets = useSafeAreaInsets();
  const screenPx = useResponsiveValue(responsiveScreenPx);

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<MyItem>) => <MyRow item={item} />,
    [],
  );

  return (
    <View style={styles.root}>
      <ScreenBackground />
      <FlashList
        data={items}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        estimatedItemSize={72}
        contentContainerStyle={{
          paddingTop: insets.top + 16,
          paddingBottom: TAB_BAR_TOTAL_HEIGHT + insets.bottom + 16,
          paddingHorizontal: screenPx,
        }}
        showsVerticalScrollIndicator={false}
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

---

## Template 6: Component with Size Tokens

Use `theme.sizes.*` for all component dimensions.

```tsx
const styles = StyleSheet.create((theme) => ({
  avatar: {
    width: theme.sizes.avatarMd,
    height: theme.sizes.avatarMd,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.accentTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconButton: {
    width: theme.sizes.avatarMd,
    height: theme.sizes.avatarMd,
    borderRadius: theme.radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusDot: {
    width: theme.sizes.statusDot,
    height: theme.sizes.statusDot,
    borderRadius: theme.sizes.statusDot / 2,
  },
  sparkline: {
    width: theme.sizes.sparklineWidth,
    height: theme.sizes.sparklineHeight,
  },
}));
```
