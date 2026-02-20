// app/(tabs)/more.tsx
// Feature hub — links to every screen in the app, grouped by category

import React, { useCallback } from 'react';
import { TabErrorBoundary } from '@/components/composites/TabErrorBoundary';
import { View, ScrollView, Pressable } from 'react-native';
import Animated, { FadeIn, Easing } from 'react-native-reanimated';
import { ScreenBackground } from '@/components/primitives/ScreenBackground';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard } from '@/components/primitives';
import { TAB_BAR_TOTAL_HEIGHT } from '@/components/navigation/FloatingTabBar';

interface FeatureLink {
  label: string;
  icon: string;
  route: string;
  badge?: string;
}

interface FeatureSection {
  title: string;
  links: FeatureLink[];
}

const SECTIONS: FeatureSection[] = [
  {
    title: 'Trading',
    links: [
      { label: 'Market Data', icon: 'analytics-outline', route: '/market-data' },
      { label: 'Trade Execute', icon: 'swap-horizontal-outline', route: '/trade-execute' },
      { label: 'Options Chain', icon: 'options-outline', route: '/options' },
      { label: 'Futures', icon: 'bar-chart-outline', route: '/futures' },
      { label: 'Strategy Builder', icon: 'construct-outline', route: '/strategy-builder' },
      { label: 'Strategy Templates', icon: 'library-outline', route: '/strategy-templates' },
      { label: 'Trading Ladder', icon: 'reorder-four-outline', route: '/trading-ladder' },
    ],
  },
  {
    title: 'Research & Data',
    links: [
      { label: 'Research Center', icon: 'flask-outline', route: '/research' },
      { label: 'Live Events', icon: 'calendar-outline', route: '/events' },
      { label: 'Curated Portfolios', icon: 'briefcase-outline', route: '/curated-portfolios' },
    ],
  },
  {
    title: 'Social & Community',
    links: [
      { label: 'Community Feed', icon: 'people-outline', route: '/community' },
      { label: 'Copy Trading', icon: 'copy-outline', route: '/copy-trading' },
      { label: 'P&L Share Cards', icon: 'share-social-outline', route: '/share-card' },
      { label: 'Competitions', icon: 'trophy-outline', route: '/competitions' },
    ],
  },
  {
    title: 'Learn & Grow',
    links: [
      { label: 'Learn & Earn', icon: 'school-outline', route: '/learn' },
      { label: 'Gamification', icon: 'game-controller-outline', route: '/gamification' },
      { label: 'Demo Mode', icon: 'play-outline', route: '/demo' },
      { label: 'Referral Program', icon: 'gift-outline', route: '/referral' },
    ],
  },
  {
    title: 'Account & Settings',
    links: [
      { label: 'Settings', icon: 'settings-outline', route: '/settings' },
      { label: 'Notifications', icon: 'notifications-outline', route: '/notifications' },
      { label: 'Notification Settings', icon: 'notifications-circle-outline', route: '/notification-settings' },
      { label: 'Responsible Trading', icon: 'shield-checkmark-outline', route: '/responsible-trading' },
      { label: 'API Settings', icon: 'code-outline', route: '/api-settings' },
    ],
  },
];

export default function MoreScreen() {
  const insets = useSafeAreaInsets();
  const { theme } = useUnistyles();
  const router = useRouter();

  const handlePress = useCallback(
    (route: string) => {
      router.push(route);
    },
    [router],
  );

  return (
    <TabErrorBoundary tabName="More">
      <Animated.View entering={FadeIn.duration(250).easing(Easing.bezier(0.25, 0.1, 0.25, 1))} style={styles.root} accessibilityLabel="More screen" accessibilityRole="none">
        <ScreenBackground />
        <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + theme.spacing.p4, paddingBottom: TAB_BAR_TOTAL_HEIGHT + insets.bottom + theme.spacing.p4 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Text variant="largeTitle" style={styles.title}>
          Explore
        </Text>
        <Text variant="body" style={styles.subtitle}>
          All AGRX features
        </Text>

        {SECTIONS.map((section) => (
          <View key={section.title} style={styles.section}>
            <Text variant="headline" style={styles.sectionTitle}>
              {section.title}
            </Text>
            <GlassCard>
              {section.links.map((link, i) => (
                <React.Fragment key={link.route}>
                  <Pressable
                    onPress={() => handlePress(link.route)}
                    style={({ pressed }) => [
                      styles.row,
                      pressed && styles.rowPressed,
                    ]}
                    accessibilityLabel={link.label}
                    accessibilityRole="link"
                  >
                    <View style={styles.iconContainer}>
                      <Ionicons
                        name={link.icon as keyof typeof Ionicons.glyphMap}
                        size={20}
                        color={theme.colors.accent}
                      />
                    </View>
                    <Text variant="body" style={styles.rowLabel}>
                      {link.label}
                    </Text>
                    <Ionicons
                      name="chevron-forward"
                      size={16}
                      color={theme.colors.tertiaryLabel}
                    />
                  </Pressable>
                  {i < section.links.length - 1 && (
                    <View style={styles.separator} />
                  )}
                </React.Fragment>
              ))}
            </GlassCard>
          </View>
        ))}
      </ScrollView>
      </Animated.View>
    </TabErrorBoundary>
  );
}

const styles = StyleSheet.create((theme) => ({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: theme.spacing.screenPx,
    gap: theme.spacing.p4,
  },
  title: {
    color: theme.colors.label,
  },
  subtitle: {
    color: theme.colors.secondaryLabel,
    marginTop: -theme.spacing.p2,
  },
  section: {
    gap: theme.spacing.p2,
  },
  sectionTitle: {
    color: theme.colors.secondaryLabel,
    paddingLeft: theme.spacing.p1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.p3,
    paddingHorizontal: theme.spacing.p1,
    gap: theme.spacing.p3,
  },
  rowPressed: {
    opacity: 0.6,
  },
  iconContainer: {
    width: theme.sizes.avatarSm,
    height: theme.sizes.avatarSm,
    borderRadius: theme.radii.sm,
    backgroundColor: theme.colors.tertiaryBackground,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowLabel: {
    flex: 1,
    color: theme.colors.label,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: theme.colors.separator,
    marginLeft: theme.spacing.p8 + theme.spacing.p3,
  },
}));
