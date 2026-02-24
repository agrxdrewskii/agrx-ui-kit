// src/components/navigation/FloatingTabBar.tsx
// Floating pill tab bar with raised center FAB
//
// Animation language: crisp timing curves, zero bounce.
// - Active indicator: timing.fast (150ms) ease-out opacity on ellipse only
// - Inactive tab press: usePress('tabIcon') — scale-only
// - FAB press: usePress('primaryCta') — subtle scale
//
// Layout:  [Home] [Portfolio]  (+)  [Trade] [More]
//
// Each tab is a vertical column: icon (with circular ellipse highlight) + label.
// Labels are ALWAYS visible on all tabs — only color changes by state.
//
// Responsive: percentage-based width with maxWidth caps per breakpoint.
//   Phone:  width 92%, maxWidth 460
//   Tablet: width 65%, maxWidth 520

import React, { memo, useCallback, useEffect } from 'react';
import { View, Pressable, Platform, useWindowDimensions, StyleSheet, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useUnistyles } from 'react-native-unistyles';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import type { Route } from '@react-navigation/native';
import { usePress } from '../../hooks/usePress';
import { timing } from '../../theme/tokens/animations';
import { useQuickActionStore } from '../../stores/useQuickActionStore';
import { Text } from '../primitives/Text';

// ── Tab config ──────────────────────────────────────────────────────────────
const TAB_ICONS: Record<
  string,
  { active: keyof typeof Ionicons.glyphMap; inactive: keyof typeof Ionicons.glyphMap }
> = {
  index: { active: 'home', inactive: 'home-outline' },
  portfolio: { active: 'wallet', inactive: 'wallet-outline' },
  trade: { active: 'trending-up', inactive: 'trending-up-outline' },
  more: { active: 'apps', inactive: 'apps-outline' },
};

const TAB_LABELS: Record<string, string> = {
  index: 'Home',
  portfolio: 'Portfolio',
  trade: 'Trade',
  more: 'More',
};

const FALLBACK_ICONS = {
  active: 'ellipse' as keyof typeof Ionicons.glyphMap,
  inactive: 'ellipse-outline' as keyof typeof Ionicons.glyphMap,
};

// ── Dimensions ──────────────────────────────────────────────────────────────
const ICON_SIZE = 24;
const INDICATOR_SIZE = 40;
const ICON_LABEL_GAP = 3;
const TAB_HIT_HEIGHT = 62;
const PILL_PAD_V = 8;
const PILL_PAD_H = 8;
const FAB_SIZE = 60;
const FAB_RISE = 22;
const FAB_ICON_SIZE = 30;

const TABLET_BREAKPOINT = 768;

export const TAB_BAR_PILL_HEIGHT = PILL_PAD_V * 2 + TAB_HIT_HEIGHT + 1;
export const TAB_BAR_TOTAL_HEIGHT = TAB_BAR_PILL_HEIGHT + 12;

// ── Tab Item ────────────────────────────────────────────────────────────────
interface TabItemProps {
  routeName: string;
  isFocused: boolean;
  onPress: () => void;
  onLongPress: () => void;
}

const TabItem = memo(function TabItem({
  routeName,
  isFocused,
  onPress,
  onLongPress,
}: TabItemProps) {
  const { theme } = useUnistyles();
  const { animatedStyle: pressStyle, pressHandlers } = usePress('tabIcon');
  const icons = TAB_ICONS[routeName] ?? FALLBACK_ICONS;
  const label = TAB_LABELS[routeName] ?? routeName;

  const indicatorOpacity = useSharedValue(isFocused ? 1 : 0);

  useEffect(() => {
    indicatorOpacity.value = withTiming(isFocused ? 1 : 0, timing.fast);
  }, [isFocused, indicatorOpacity]);

  const indicatorStyle = useAnimatedStyle(() => ({
    opacity: indicatorOpacity.value,
  }));

  const iconColor = isFocused ? theme.nav.activeIcon : theme.colors.tertiaryLabel;
  const labelColor = isFocused ? theme.nav.activeLabel : theme.colors.tertiaryLabel;

  return (
    <Animated.View style={[styles.tabSlot, !isFocused ? pressStyle : undefined]}>
      <Pressable
        accessibilityRole="button"
        accessibilityState={isFocused ? { selected: true } : {}}
        accessibilityLabel={`${label} tab`}
        onPress={onPress}
        onLongPress={onLongPress}
        {...(!isFocused ? pressHandlers : {})}
        style={styles.tabHit}
      >
        <View style={styles.iconRow}>
          <Animated.View
            style={[styles.indicator, { backgroundColor: theme.nav.indicatorBg }, indicatorStyle]}
          />
          <Ionicons
            name={isFocused ? icons.active : icons.inactive}
            size={ICON_SIZE}
            color={iconColor}
          />
        </View>
        <Text
          variant="caption2"
          style={{ textAlign: 'center' as const, color: labelColor }}
          numberOfLines={1}
        >
          {label}
        </Text>
      </Pressable>
    </Animated.View>
  );
});

TabItem.displayName = 'TabItem';

// ── Center FAB ──────────────────────────────────────────────────────────────
const CenterFab = memo(function CenterFab() {
  const { theme } = useUnistyles();
  const { animatedStyle: pressStyle, pressHandlers } = usePress('primaryCta');
  const toggle = useQuickActionStore((s) => s.toggle);

  const onPress = useCallback(() => {
    toggle();
  }, [toggle]);

  const gradientColors = theme.nav.fabGradient as unknown as [string, string, ...string[]];

  return (
    <View style={styles.fabAnchor} pointerEvents="box-none">
      <Animated.View style={[styles.fabTouch, pressStyle as ViewStyle]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Quick actions"
          onPress={onPress}
          {...pressHandlers}
          style={[
            styles.fabTouch,
            Platform.OS === 'ios'
              ? {
                  shadowColor: theme.nav.fabShadow,
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.3,
                  shadowRadius: 12,
                }
              : { elevation: 12 },
          ]}
        >
          <LinearGradient
            colors={gradientColors}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.fabFill, { borderColor: theme.nav.fabBorder }]}
          >
            <Ionicons name="add" size={FAB_ICON_SIZE} color={theme.nav.fabIcon} />
          </LinearGradient>
        </Pressable>
      </Animated.View>
    </View>
  );
});

CenterFab.displayName = 'CenterFab';

// ── Main FloatingTabBar ─────────────────────────────────────────────────────
function FloatingTabBarComponent({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const { theme } = useUnistyles();
  const { width: screenWidth } = useWindowDimensions();

  const isTablet = screenWidth >= TABLET_BREAKPOINT;
  const shellWidth = isTablet ? ('65%' as const) : ('92%' as const);
  const shellMaxWidth = isTablet ? 520 : 460;

  const midpoint = Math.ceil(state.routes.length / 2);

  const renderTab = (route: Route<string>, index: number) => {
    const isFocused = state.index === index;

    const onPress = () => {
      const event = navigation.emit({
        type: 'tabPress',
        target: route.key,
        canPreventDefault: true,
      });
      if (!isFocused && !event.defaultPrevented) {
        navigation.navigate(route.name, route.params);
      }
    };

    const onLongPress = () => {
      navigation.emit({ type: 'tabLongPress', target: route.key });
    };

    return (
      <TabItem
        key={route.key}
        routeName={route.name}
        isFocused={isFocused}
        onPress={onPress}
        onLongPress={onLongPress}
      />
    );
  };

  return (
    <View
      style={[styles.wrapper, { paddingBottom: Math.max(insets.bottom, 8) }]}
      pointerEvents="box-none"
    >
      <View
        style={[
          styles.shell,
          {
            width: shellWidth,
            maxWidth: shellMaxWidth,
            borderTopColor: theme.nav.borderTop,
            borderLeftColor: theme.nav.borderSide,
            borderRightColor: theme.nav.borderSide,
            borderBottomColor: theme.nav.borderBottom,
          },
        ]}
      >
        <View style={styles.pill}>
          <BlurView
            intensity={theme.card.blurIntensity}
            tint={theme.card.blurTint}
            style={styles.fill}
          />
          <View style={[styles.fill, { backgroundColor: theme.colors.navSurface }]} />
          <View style={[styles.specularTop, { backgroundColor: theme.card.innerHighlight }]} />
          <View style={[styles.specularBottom, { backgroundColor: theme.colors.separator }]} />
          {state.routes.slice(0, midpoint).map((route: Route<string>, i: number) => renderTab(route, i))}
          <View style={styles.spacer} />
          {state.routes.slice(midpoint).map((route: Route<string>, i: number) => renderTab(route, midpoint + i))}
        </View>
      </View>
      <CenterFab />
    </View>
  );
}

FloatingTabBarComponent.displayName = 'FloatingTabBar';

export const FloatingTabBar = memo(FloatingTabBarComponent);

// ── Styles ──────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
    wrapper: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      alignItems: 'center',
      paddingHorizontal: 12,
      zIndex: 100,
    },
  shell: {
    borderRadius: 9999,
    borderWidth: 0.5,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 9999,
    paddingVertical: PILL_PAD_V,
    paddingHorizontal: PILL_PAD_H,
    overflow: 'hidden',
  },
  fill: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  specularTop: {
    position: 'absolute',
    top: 0,
    left: 40,
    right: 40,
    height: 0.5,
    borderRadius: 0.5,
    zIndex: 1,
  },
  specularBottom: {
    position: 'absolute',
    bottom: 0,
    left: 48,
    right: 48,
    height: 0.5,
    borderRadius: 0.5,
    zIndex: 1,
  },
  tabSlot: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabHit: {
    alignItems: 'center',
    justifyContent: 'center',
    height: TAB_HIT_HEIGHT,
    width: '100%',
    gap: ICON_LABEL_GAP,
  },
  iconRow: {
    width: INDICATOR_SIZE,
    height: INDICATOR_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  indicator: {
    position: 'absolute',
    width: INDICATOR_SIZE,
    height: INDICATOR_SIZE,
    borderRadius: INDICATOR_SIZE / 2,
  },
  spacer: {
    flex: 1,
  },
    fabAnchor: {
      position: 'absolute',
      top: -FAB_RISE,
      left: 0,
      right: 0,
      alignItems: 'center',
      zIndex: 101,
    },
  fabTouch: {
    width: FAB_SIZE,
    height: FAB_SIZE,
    borderRadius: FAB_SIZE / 2,
  },
  fabFill: {
    width: FAB_SIZE,
    height: FAB_SIZE,
    borderRadius: FAB_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0.5,
  },
});
