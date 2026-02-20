// src/components/layouts/LeaderProfileLayout.tsx
// Tier 2 Layout - Leader profile detail screen for copy trading

import React, { memo, useCallback } from 'react';
import { View, Pressable } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard, GradientButton } from '../primitives';
import { PerformanceChart } from '../composites/PerformanceChart';
import { RiskScoreIndicator } from '../composites/RiskScoreIndicator';
import type { LeaderData } from '../composites/LeaderboardItem';

interface HoldingItem {
  symbol: string;
  allocation: number;
}

export interface LeaderProfileLayoutProps {
  leader: LeaderData;
  chartData: Array<{ timestamp: number; value: number }>;
  holdings: HoldingItem[];
  onCopy?: () => void;
  onBack?: () => void;
}

function LeaderProfileLayoutComponent({
  leader,
  chartData,
  holdings,
  onCopy,
  onBack,
}: LeaderProfileLayoutProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const insets = useSafeAreaInsets();

  const handleBack = useCallback(() => {
    onBack?.();
  }, [onBack]);

  const handleCopy = useCallback(() => {
    onCopy?.();
  }, [onCopy]);

  const formatReturn = useCallback((val: number | undefined) => {
    if (val === undefined) return 'N/A';
    const sign = val >= 0 ? '+' : '−';
    return `${sign}${Math.abs(val).toFixed(1)}%`;
  }, []);

  const getReturnColor = useCallback(
    (val: number | undefined) => {
      if (val === undefined) return theme.colors.secondaryLabel;
      return val >= 0 ? theme.colors.gain : theme.colors.loss;
    },
    [theme.colors.secondaryLabel, theme.colors.gain, theme.colors.loss],
  );

  const avatarInitial = leader.username.charAt(0).toUpperCase();

  const renderHoldingItem = useCallback(
    ({ item: h }: { item: HoldingItem }) => (
      <View style={styles.holdingRow}>
        <Text variant="body" style={styles.holdingSymbol}>
          {h.symbol}
        </Text>
        <Text variant="body" style={styles.holdingAlloc}>
          {h.allocation}%
        </Text>
      </View>
    ),
    [],
  );

  const keyExtractorHolding = useCallback((item: HoldingItem) => item.symbol, []);

  const ListHeader = useCallback(
    () => (
      <>
        {/* Avatar + Bio */}
        <GlassCard style={styles.profileCard}>
          <View style={styles.profileRow}>
            <View style={[styles.avatar, { backgroundColor: theme.colors.accentTint }]}>
              <Text variant="title1" style={{ color: theme.colors.accent }}>
                {avatarInitial}
              </Text>
            </View>
            <View style={styles.profileInfo}>
              <Text variant="title2" style={styles.username}>
                {leader.username}
              </Text>
              <Text variant="caption1" style={styles.followers}>
                {leader.followers.toLocaleString()} followers · {leader.copiers.toLocaleString()}{' '}
                copiers
              </Text>
            </View>
          </View>
          {leader.bio && (
            <Text variant="body" style={styles.bio}>
              {leader.bio}
            </Text>
          )}
        </GlassCard>

        {/* Stats Row: 3 cards */}
        <View style={styles.statsRow}>
          <GlassCard style={styles.statCard}>
            <Text variant="caption1" style={styles.statLabel}>
              30d Return
            </Text>
            <Text
              variant="title3Bold"
              style={{ color: getReturnColor(leader.return30d), fontFamily: theme.fontFamily.mono }}
            >
              {formatReturn(leader.return30d)}
            </Text>
          </GlassCard>
          <GlassCard style={styles.statCard}>
            <Text variant="caption1" style={styles.statLabel}>
              Followers
            </Text>
            <Text variant="title3" style={styles.statValue}>
              {leader.followers.toLocaleString()}
            </Text>
          </GlassCard>
          <GlassCard style={styles.statCard}>
            <Text variant="caption1" style={styles.statLabel}>
              Copiers
            </Text>
            <Text variant="title3" style={styles.statValue}>
              {leader.copiers.toLocaleString()}
            </Text>
          </GlassCard>
        </View>

        {/* Performance Returns */}
        <View style={styles.returnsRow}>
          <GlassCard style={styles.returnCard}>
            <Text variant="caption2" style={styles.returnLabel}>
              30d
            </Text>
            <Text
              variant="headline"
              style={{ color: getReturnColor(leader.return30d), fontFamily: theme.fontFamily.mono }}
            >
              {formatReturn(leader.return30d)}
            </Text>
          </GlassCard>
          <GlassCard style={styles.returnCard}>
            <Text variant="caption2" style={styles.returnLabel}>
              90d
            </Text>
            <Text
              variant="headline"
              style={{ color: getReturnColor(leader.return90d), fontFamily: theme.fontFamily.mono }}
            >
              {formatReturn(leader.return90d)}
            </Text>
          </GlassCard>
          <GlassCard style={styles.returnCard}>
            <Text variant="caption2" style={styles.returnLabel}>
              All-time
            </Text>
            <Text
              variant="headline"
              style={{
                color: getReturnColor(leader.returnAllTime),
                fontFamily: theme.fontFamily.mono,
              }}
            >
              {formatReturn(leader.returnAllTime)}
            </Text>
          </GlassCard>
        </View>

        {/* Risk Score */}
        <RiskScoreIndicator score={leader.riskScore} size="medium" />

        {/* Performance Chart */}
        <PerformanceChart data={chartData} height={250} />

        {/* Current Holdings header */}
        {holdings.length > 0 && (
          <GlassCard>
            <Text variant="headline" style={styles.sectionTitle}>
              Current Holdings
            </Text>
          </GlassCard>
        )}
      </>
    ),
    [
      theme.colors.accentTint,
      theme.colors.accent,
      theme.fontFamily.mono,
      avatarInitial,
      leader,
      chartData,
      holdings.length,
      getReturnColor,
      formatReturn,
    ],
  );

  const ListFooter = useCallback(
    () => <View style={{ height: theme.spacing.p16 + theme.spacing.p8 }} />,
    [theme.spacing.p16, theme.spacing.p8],
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable
          onPress={handleBack}
          accessibilityLabel="Go back"
          accessibilityRole="button"
          style={styles.backButton}
        >
          <Ionicons name="chevron-back" size={24} color={theme.colors.label} />
        </Pressable>
        <Text variant="headline" style={styles.headerTitle}>
          {leader.username}
        </Text>
        <View style={styles.backButton} />
      </View>

      <View style={styles.scroll}>
        <FlashList
          data={holdings}
          renderItem={renderHoldingItem}
          keyExtractor={keyExtractorHolding}
          ListHeaderComponent={ListHeader}
          ListFooterComponent={ListFooter}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        />
      </View>

      {/* Fixed Bottom CTA */}
      <View style={[styles.bottomCTA, { paddingBottom: insets.bottom + theme.spacing.p3 }]}>
        <GradientButton onPress={handleCopy}>Copy This Leader</GradientButton>
      </View>
    </View>
  );
}

LeaderProfileLayoutComponent.displayName = 'LeaderProfileLayout';

export default memo(LeaderProfileLayoutComponent);
export { LeaderProfileLayoutComponent as LeaderProfileLayout };

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p3,
  },
  backButton: {
    width: theme.sizes.avatarMd,
    height: theme.sizes.avatarMd,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    color: theme.colors.headingPrimary,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.p4,
    gap: theme.spacing.p4,
  },
  profileCard: {
    gap: theme.spacing.p3,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
  },
  avatar: {
    width: theme.sizes.avatarLg,
    height: theme.sizes.avatarLg,
    borderRadius: theme.radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInfo: {
    flex: 1,
    gap: theme.spacing.p1,
  },
  username: {
    color: theme.colors.label,
  },
  followers: {
    color: theme.colors.tertiaryLabel,
    fontFamily: theme.fontFamily.mono,
  },
  bio: {
    color: theme.colors.secondaryLabel,
    lineHeight: 22,
  },
  statsRow: {
    flexDirection: 'row',
    gap: theme.spacing.p2,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    gap: theme.spacing.p1,
    padding: theme.spacing.p3,
  },
  statLabel: {
    color: theme.colors.secondaryLabel,
  },
  statValue: {
    color: theme.colors.label,
    ...theme.typography.title3Bold,
    fontFamily: theme.fontFamily.mono,
  },
  returnsRow: {
    flexDirection: 'row',
    gap: theme.spacing.p2,
  },
  returnCard: {
    flex: 1,
    alignItems: 'center',
    gap: theme.spacing.p1,
    padding: theme.spacing.p3,
  },
  returnLabel: {
    color: theme.colors.tertiaryLabel,
  },
  sectionTitle: {
    color: theme.colors.headingSecondary,
    marginBottom: theme.spacing.p3,
  },
  holdingsList: {
    gap: theme.spacing.p2,
  },
  holdingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: theme.spacing.p2,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.separator,
  },
  holdingSymbol: {
    color: theme.colors.label,
    ...theme.typography.bodySemiBold,
    fontFamily: theme.fontFamily.mono,
  },
  holdingAlloc: {
    color: theme.colors.secondaryLabel,
    fontFamily: theme.fontFamily.mono,
  },
  bottomCTA: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: theme.spacing.p4,
    paddingTop: theme.spacing.p3,
    backgroundColor: theme.colors.background,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.separator,
  },
  ctaButton: {
    width: '100%',
  },
}));
