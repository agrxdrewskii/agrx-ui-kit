// src/components/composites/PortfolioCard.tsx
// Tier 1 Composite - Curated portfolio browse card with stats

import React, { memo, useCallback } from 'react';
import { View, Pressable } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { sizes } from '../../theme/tokens/sizes';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard, Badge } from '../primitives';

// ── Types ────────────────────────────────────────────────────────────

export type PortfolioTheme = 'blue_chips' | 'dividend' | 'growth' | 'top_performers';

export interface AssetWeight {
  symbol: string;
  name: string;
  weight: number;
  currentPrice: number;
}

export interface CuratedPortfolioData {
  id: string;
  name: string;
  theme: PortfolioTheme;
  description: string;
  icon: string;
  returnYTD: number;
  riskLevel: 'low' | 'medium' | 'high';
  minInvestment: number;
  assets: AssetWeight[];
  totalInvestors: number;
}

// ── Props ────────────────────────────────────────────────────────────

export interface PortfolioCardProps {
  portfolio: CuratedPortfolioData;
  onPress?: (id: string) => void;
}

// ── Helpers ──────────────────────────────────────────────────────────

// Theme colors are resolved from the theme object at render time
// to support light/dark/OLED properly. See getThemeColor() below.

const riskBadgeVariant = (level: 'low' | 'medium' | 'high') => {
  if (level === 'low') return 'gain' as const;
  if (level === 'medium') return 'warn' as const;
  return 'loss' as const;
};

// ── Component ────────────────────────────────────────────────────────

function PortfolioCardComponent({ portfolio, onPress }: PortfolioCardProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const handlePress = useCallback(() => {
    onPress?.(portfolio.id);
  }, [onPress, portfolio.id]);

  const themeColorMap: Record<PortfolioTheme, { color: string; tint: string }> = {
    blue_chips: { color: theme.colors.accentSecondary, tint: theme.colors.accentTint },
    dividend: { color: theme.colors.gain, tint: theme.colors.gainTint },
    growth: { color: theme.colors.lime, tint: theme.colors.limeTint },
    top_performers: { color: theme.colors.orange, tint: theme.colors.orangeTint },
  };
  const { color: iconColor, tint: iconTintColor } = themeColorMap[portfolio.theme];
  const isPositive = portfolio.returnYTD >= 0;

  return (
    <Pressable
      onPress={handlePress}
      accessibilityLabel={`View ${portfolio.name} portfolio`}
      accessibilityRole="button"
    >
      <GlassCard style={styles.card}>
        {/* Header: icon + name */}
        <View style={styles.header}>
          <View style={[styles.iconCircle, { backgroundColor: iconTintColor }]}>
            <Ionicons
              name={portfolio.icon as keyof typeof Ionicons.glyphMap}
              size={22}
              color={iconColor}
            />
          </View>
          <Text variant="headline" style={styles.name}>
            {portfolio.name}
          </Text>
        </View>

        {/* Description */}
        <Text variant="caption1" style={styles.description} numberOfLines={2}>
          {portfolio.description}
        </Text>

        {/* Stats row */}
        <View style={styles.statsRow}>
          <Text
            variant="headline"
            style={{
              color: isPositive ? theme.colors.gain : theme.colors.loss,
              fontFamily: theme.fontFamily.mono,
            }}
          >
            {isPositive ? '+' : '−'}
            {Math.abs(portfolio.returnYTD).toFixed(1)}%
          </Text>

          <Badge variant={riskBadgeVariant(portfolio.riskLevel)}>
            {portfolio.riskLevel.charAt(0).toUpperCase() + portfolio.riskLevel.slice(1)} Risk
          </Badge>

          <View style={styles.investorsStat}>
            <Ionicons name="people-outline" size={14} color={theme.colors.tertiaryLabel} />
            <Text variant="caption1" style={styles.investorsText}>
              {portfolio.totalInvestors.toLocaleString()}
            </Text>
          </View>
        </View>

        {/* Footer */}
        <Text variant="caption2" style={styles.footer}>
          Min. €{portfolio.minInvestment}
        </Text>
      </GlassCard>
    </Pressable>
  );
}

PortfolioCardComponent.displayName = 'PortfolioCard';

export const PortfolioCard = memo(PortfolioCardComponent);
export default PortfolioCard;

// ── Styles ───────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  card: {
    gap: theme.spacing.p3,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
  },
  iconCircle: {
    width: sizes.touchTarget,
    height: sizes.touchTarget,
    borderRadius: theme.radii.lg,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },

  name: {
    color: theme.colors.label,
    flex: 1,
  },
  description: {
    color: theme.colors.secondaryLabel,
    lineHeight: 18,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
  },
  investorsStat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p1,
    marginLeft: 'auto',
  },
  investorsText: {
    color: theme.colors.tertiaryLabel,
  },
  footer: {
    color: theme.colors.tertiaryLabel,
  },
}));
