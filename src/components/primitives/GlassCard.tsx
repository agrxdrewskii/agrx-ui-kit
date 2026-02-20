// src/components/primitives/GlassCard.tsx
// Tier 0 Primitive — iOS-fidelity glassmorphism card with real blur
//
// Variants:
//   default  — frosted glass (BlurView + rgba tint + border + subtle shadow)
//   elevated — frosted glass with stronger shadow for floating UI
//   hero     — accent-tinted glass with glow shadow
//   solid    — opaque secondaryBackground (no blur, standard border)
//   flat     — no border, no shadow, no blur (minimal container)
//
// Layers (default/elevated/hero):
//   1. BlurView (native frosted glass — UIVisualEffectView on iOS)
//   2. Color tint overlay (rgba surface color)
//   3. Top-edge inner highlight (0.5px lit edge — physical light cue)
//   4. Content (children)

import React, { memo } from 'react';
import { View, Platform, type StyleProp, type ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

export type GlassCardVariant = 'default' | 'elevated' | 'solid' | 'flat' | 'hero';

export interface GlassCardProps {
  children: React.ReactNode;
  variant?: GlassCardVariant;
  style?: StyleProp<ViewStyle>;
  noPadding?: boolean;
}

const BLUR_VARIANTS: Set<GlassCardVariant> = new Set(['default', 'elevated', 'hero']);

function GlassCardComponent({
  children,
  variant = 'default',
  style,
  noPadding = false,
}: GlassCardProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const cardCfg = theme.card;
  const hasBlur = BLUR_VARIANTS.has(variant);
  const isHero = variant === 'hero';

  return (
    <View
      style={[
        styles.outer(variant),
        // Variant-specific shadows
        variant === 'default' &&
          Platform.OS === 'ios' && {
            shadowColor: cardCfg.shadowColor,
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.04,
            shadowRadius: 4,
          },
        variant === 'default' && Platform.OS === 'android' && { elevation: 1 },
        variant === 'elevated' &&
          Platform.OS === 'ios' && {
            shadowColor: cardCfg.shadowColor,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.12,
            shadowRadius: 12,
          },
        variant === 'elevated' && Platform.OS === 'android' && { elevation: 6 },
        isHero &&
          Platform.OS === 'ios' && {
            shadowColor: theme.colors.accent,
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 0.18,
            shadowRadius: 20,
          },
        isHero && Platform.OS === 'android' && { elevation: 8 },
        noPadding && styles.noPadding,
        style,
      ]}
    >
      {/* Layer 1: Native blur (default, elevated, hero only) */}
      {hasBlur && (
        <BlurView
          intensity={cardCfg.blurIntensity}
          tint={cardCfg.blurTint}
          style={styles.absoluteFill}
        />
      )}

      {/* Layer 2: Color tint overlay */}
      {hasBlur && (
        <View
          style={[
            styles.absoluteFill,
            {
              backgroundColor: isHero ? theme.colors.heroSurface : theme.colors.cardSurface,
            },
          ]}
        />
      )}

      {/* Layer 3: Top-edge inner highlight (lit edge — physical light cue) */}
      {hasBlur && (
        <View style={[styles.innerHighlight, { backgroundColor: cardCfg.innerHighlight }]} />
      )}

      {/* Layer 4: Content */}
      {children}
    </View>
  );
}

GlassCardComponent.displayName = 'GlassCard';

export const GlassCard = memo(GlassCardComponent);

const styles = StyleSheet.create((theme) => ({
  outer: (variant: GlassCardVariant) => ({
    borderRadius: theme.radii.lg,
    padding: theme.spacing.cardPadding,
    overflow: 'hidden' as const,
    // Background: solid for solid/flat, transparent for blur variants (blur provides the fill)
    backgroundColor:
      variant === 'solid'
        ? theme.colors.secondaryBackground
        : variant === 'flat'
          ? theme.colors.secondaryBackground
          : 'transparent',
    // Border
    borderWidth: variant === 'flat' ? 0 : 0.5,
    borderColor: variant === 'hero' ? theme.colors.cardBorderAccent : theme.colors.cardBorder,
  }),
  noPadding: {
    padding: 0,
  },
  absoluteFill: {
    position: 'absolute' as const,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: theme.radii.lg,
  },
  innerHighlight: {
    position: 'absolute' as const,
    top: 0,
    left: theme.spacing.p4,
    right: theme.spacing.p4,
    height: 0.5,
    borderRadius: 0.5,
    zIndex: 1,
  },
}));
