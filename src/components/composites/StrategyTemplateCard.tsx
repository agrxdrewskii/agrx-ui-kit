// src/components/composites/StrategyTemplateCard.tsx
// Tier 1 Composite — Strategy template browse card

import React, { memo, useCallback } from 'react';
import { View, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard, Badge } from '../primitives';
import type { BadgeVariant } from '../primitives/Badge';

// ── Types ───────────────────────────────────────────────────────────────────

export type StrategyDifficulty = 'beginner' | 'intermediate' | 'advanced';

export interface StrategyTemplate {
  id: string;
  name: string;
  description: string;
  legs: Omit<
    import('./StrategyLegInput').StrategyLeg,
    'id' | 'strike' | 'expiration' | 'premium'
  >[];
  maxProfit: string;
  maxLoss: string;
  difficulty: StrategyDifficulty;
  category: 'bullish' | 'bearish' | 'neutral' | 'volatile';
}

export interface StrategyTemplateCardProps {
  template: StrategyTemplate;
  onSelect?: (id: string) => void;
  style?: ViewStyle;
}

// ── Helpers ─────────────────────────────────────────────────────────────────

const DIFFICULTY_BADGE: Record<StrategyDifficulty, BadgeVariant> = {
  beginner: 'gain',
  intermediate: 'warn',
  advanced: 'loss',
};

const CATEGORY_BADGE: Record<StrategyTemplate['category'], BadgeVariant> = {
  bullish: 'gain',
  bearish: 'loss',
  neutral: 'amberBright',
  volatile: 'purple',
};

const DIFFICULTY_LABEL: Record<StrategyDifficulty, string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
};

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

// ── Component ───────────────────────────────────────────────────────────────

function StrategyTemplateCardComponent({
  template,
  onSelect,
  style,
}: StrategyTemplateCardProps): React.JSX.Element {
  const handlePress = useCallback(() => {
    onSelect?.(template.id);
  }, [onSelect, template.id]);

  return (
    <Pressable
      onPress={handlePress}
      accessibilityLabel={`Strategy template: ${template.name}`}
      accessibilityRole="button"
    >
      <GlassCard style={[styles.card, style]}>
        {/* Header: name + difficulty badge */}
        <View style={styles.header}>
          <Text variant="headline" style={styles.name} numberOfLines={1}>
            {template.name}
          </Text>
          <Badge variant={DIFFICULTY_BADGE[template.difficulty]}>
            {DIFFICULTY_LABEL[template.difficulty]}
          </Badge>
        </View>

        {/* Category badge */}
        <Badge variant={CATEGORY_BADGE[template.category]}>
          {capitalize(template.category)}
        </Badge>

        {/* Description */}
        <Text
          variant="body"
          style={styles.description}
          numberOfLines={2}
        >
          {template.description}
        </Text>

        {/* Legs summary + max profit/loss */}
        <View style={styles.footer}>
          <View style={styles.footerLeft}>
            <Ionicons name="layers-outline" size={14} color={styles.metaText.color} />
            <Text variant="caption1" style={styles.metaText}>
              {template.legs.length} legs
            </Text>
          </View>
          <View style={styles.footerRight}>
            <Text variant="caption1" style={styles.metaText}>
              Profit: {template.maxProfit}
            </Text>
            <Text variant="caption1" style={styles.metaText}>
              Loss: {template.maxLoss}
            </Text>
          </View>
        </View>
      </GlassCard>
    </Pressable>
  );
}

StrategyTemplateCardComponent.displayName = 'StrategyTemplateCard';

export default memo(StrategyTemplateCardComponent);

// Named export for barrel
export const StrategyTemplateCard = memo(StrategyTemplateCardComponent);
StrategyTemplateCard.displayName = 'StrategyTemplateCard';

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  card: {
    gap: theme.spacing.p2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  name: {
    ...theme.typography.headlineBold,
    color: theme.colors.label,
    flex: 1,
  },
  description: {
    color: theme.colors.secondaryLabel,
    lineHeight: 20,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: theme.spacing.p1,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.separator,
  },
  footerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p1,
  },
  footerRight: {
    flexDirection: 'row',
    gap: theme.spacing.p3,
  },
  metaText: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.tertiaryLabel,
  },
}));
