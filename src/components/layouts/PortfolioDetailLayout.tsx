// src/components/layouts/PortfolioDetailLayout.tsx
// Tier 2 Layout - Portfolio detail screen with hero, chart, composition, and invest CTA

import React, { memo, useCallback } from 'react';
import { View, ScrollView, Pressable } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard, Badge, GradientButton } from '../primitives';
import { PerformanceChart } from '../composites/PerformanceChart';
import { AssetWeightListItem } from '../composites/AssetWeightListItem';
import type { CuratedPortfolioData } from '../composites/PortfolioCard';

// ── Props ────────────────────────────────────────────────────────────

export interface PortfolioDetailLayoutProps {
  portfolio: CuratedPortfolioData;
  chartData: Array<{ timestamp: number; value: number }>;
  onInvest?: () => void;
  onBack?: () => void;
  onAssetPress?: (symbol: string) => void;
}

// ── Helpers ──────────────────────────────────────────────────────────

// Theme colors resolved at render time to support light/dark/OLED.
// See getThemeColor() in the component below.

const riskBadgeVariant = (level: 'low' | 'medium' | 'high') => {
  if (level === 'low') return 'gain' as const;
  if (level === 'medium') return 'warn' as const;
  return 'loss' as const;
};

// ── Component ────────────────────────────────────────────────────────

function PortfolioDetailLayoutComponent({
  portfolio,
  chartData,
  onInvest,
  onBack,
  onAssetPress,
}: PortfolioDetailLayoutProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const insets = useSafeAreaInsets();

  const handleBack = useCallback(() => {
    onBack?.();
  }, [onBack]);

  const handleInvest = useCallback(() => {
    onInvest?.();
  }, [onInvest]);

  const handleAssetPress = useCallback(
    (symbol: string) => {
      onAssetPress?.(symbol);
    },
    [onAssetPress],
  );

  const themeColorMap: Record<string, { color: string; tint: string }> = {
    blue_chips: { color: theme.colors.accentSecondary, tint: theme.colors.accentTint },
    dividend: { color: theme.colors.gain, tint: theme.colors.gainTint },
    growth: { color: theme.colors.lime, tint: theme.colors.limeTint },
    top_performers: { color: theme.colors.orange, tint: theme.colors.orangeTint },
  };
  const { color: iconColor, tint: iconTintColor } = themeColorMap[portfolio.theme] ?? { color: theme.colors.accent, tint: theme.colors.accentTint };
  const isPositive = portfolio.returnYTD >= 0;

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header: back + name */}
        <View style={styles.header}>
          <Pressable
            onPress={handleBack}
            accessibilityLabel="Go back"
            accessibilityRole="button"
            style={styles.backBtn}
          >
            <Ionicons name="chevron-back" size={24} color={theme.colors.label} />
          </Pressable>
          <Text variant="title2" style={styles.headerTitle}>{portfolio.name}</Text>
        </View>

        {/* Hero card */}
        <GlassCard style={styles.heroCard}>
          <View style={styles.heroTop}>
            <View style={[styles.heroIconCircle, { backgroundColor: iconTintColor }]}>
              <Ionicons
                name={portfolio.icon as keyof typeof Ionicons.glyphMap}
                size={28}
                color={iconColor}
              />
            </View>
            <View style={styles.heroInfo}>
              <Text variant="headline" style={styles.heroName}>{portfolio.name}</Text>
              <Text variant="caption1" style={styles.heroDesc} numberOfLines={2}>
                {portfolio.description}
              </Text>
            </View>
          </View>

          <View style={styles.heroStats}>
            <View style={styles.heroStat}>
              <Text variant="caption2" style={styles.statLabel}>YTD Return</Text>
              <Text
                variant="headline"
                style={{ color: isPositive ? theme.colors.gain : theme.colors.loss, fontFamily: theme.fontFamily.mono }}
              >
                {isPositive ? '+' : '−'}{Math.abs(portfolio.returnYTD).toFixed(1)}%
              </Text>
            </View>
            <View style={styles.heroStat}>
              <Text variant="caption2" style={styles.statLabel}>Risk</Text>
              <Badge variant={riskBadgeVariant(portfolio.riskLevel)}>
                {portfolio.riskLevel.charAt(0).toUpperCase() + portfolio.riskLevel.slice(1)}
              </Badge>
            </View>
            <View style={styles.heroStat}>
              <Text variant="caption2" style={styles.statLabel}>Investors</Text>
              <Text variant="headline" style={styles.statValue}>
                {portfolio.totalInvestors.toLocaleString()}
              </Text>
            </View>
          </View>
        </GlassCard>

        {/* Performance chart */}
        <PerformanceChart data={chartData} height={220} />

        {/* Composition section */}
        <View style={styles.compositionSection}>
          <Text variant="title3" style={styles.sectionTitle}>Portfolio Composition</Text>
          {portfolio.assets.map((asset) => (
            <AssetWeightListItem
              key={asset.symbol}
              asset={asset}
              onPress={handleAssetPress}
            />
          ))}
        </View>

        {/* Bottom spacer */}
        <View style={{ height: theme.spacing.p16 + theme.spacing.p8 }} />
      </ScrollView>

      {/* Fixed bottom CTA */}
      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + 16 }]}>
        <GradientButton onPress={handleInvest}>
          Invest Now
        </GradientButton>
      </View>
    </View>
  );
}

PortfolioDetailLayoutComponent.displayName = 'PortfolioDetailLayout';
export const PortfolioDetailLayout = memo(PortfolioDetailLayoutComponent);

// ── Styles ───────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: theme.spacing.cardPadding,
    gap: theme.spacing.p6,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
  },
  backBtn: {
    padding: theme.spacing.p2,
  },
  headerTitle: {
    color: theme.colors.headingPrimary,
    flex: 1,
  },
  heroCard: {
    gap: theme.spacing.p6,
  },
  heroTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
  },
  heroIconCircle: {
    width: theme.sizes.touchTargetLg,
    height: theme.sizes.touchTargetLg,
    borderRadius: theme.radii.lg,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },

  heroInfo: {
    flex: 1,
    gap: theme.spacing.p2,
  },
  heroName: {
    color: theme.colors.label,
  },
  heroDesc: {
    color: theme.colors.secondaryLabel,
    lineHeight: 18,
  },
  heroStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  heroStat: {
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  statLabel: {
    color: theme.colors.tertiaryLabel,
  },
  statValue: {
    color: theme.colors.label,
    fontFamily: theme.fontFamily.mono,
  },
  compositionSection: {
    gap: theme.spacing.p3,
  },
  sectionTitle: {
    color: theme.colors.headingSecondary,
    marginBottom: theme.spacing.p1,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: theme.spacing.p6,
    paddingTop: theme.spacing.p3,
    backgroundColor: theme.colors.background,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.separator,
  },
  investCta: {
    backgroundColor: theme.colors.accent,
    paddingVertical: theme.spacing.p4,
    borderRadius: theme.radii.lg,
    alignItems: 'center',
  },
  investCtaText: {
    ...theme.typography.headlineBold,
    color: theme.colors.accentButtonText,
  },
}));
