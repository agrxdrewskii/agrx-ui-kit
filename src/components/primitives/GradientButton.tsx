// src/components/primitives/GradientButton.tsx
// Tier 0 Primitive — Glossy pill CTA with physically-modeled radial gradient lighting
// Compound component: GradientButton, GradientButton.Text, GradientButton.Icon, GradientButton.Spinner
// Backward compat: string children + leftIcon/rightIcon/loading props still work
//
// colorScheme: 'accent' (azure), 'gain' (green), 'loss' (red), 'warn' (amber)
// Layer stack (bottom → top):
//   0. Dark border wrapper (LinearGradient) + dual shadows
//   1. SVG radial gradient base (10-stop orb)
//   2. SVG radial hotspot (4-stop specular)
//   3. Linear gloss overlay (9-stop)
//   4. Inner edge highlights (top bar, bottom lip, per-side border)
//   5. Content (text, icons, loader)
//
// Variants: filled (default), outline

import React, { memo, useId, createContext, useContext } from 'react';
import { Pressable, View, ActivityIndicator, Platform } from 'react-native';
import type { ViewStyle, TextStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import Svg, { Defs, RadialGradient, Stop, Rect } from 'react-native-svg';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text } from './Text';
import { usePress } from '../../hooks/usePress';

export type GradientButtonSize = 'sm' | 'md' | 'lg';
export type GradientButtonVariant = 'filled' | 'outline';
export type GradientButtonColorScheme = 'accent' | 'gain' | 'loss' | 'warn';

// ── Context ─────────────────────────────────────────────────────────────────

interface GradientButtonContextValue {
  variant: GradientButtonVariant;
  size: GradientButtonSize;
}

const GradientButtonContext = createContext<GradientButtonContextValue>({ variant: 'filled', size: 'lg' });

// ── Sub-components ──────────────────────────────────────────────────────────

interface GBTextProps {
  children: React.ReactNode;
  style?: TextStyle;
}

const GBText = memo(function GBText({ children, style }: GBTextProps): React.JSX.Element {
  const { variant, size } = useContext(GradientButtonContext);
  const textStyle = variant === 'outline' ? styles.outlineText : styles.filledText;
  return (
    <Text variant={size === 'sm' ? 'subhead' : 'headline'} style={{ ...textStyle, ...style }}>
      {children}
    </Text>
  );
});
GBText.displayName = 'GradientButton.Text';

interface GBIconProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

const GBIcon = memo(function GBIcon({ children, style }: GBIconProps): React.JSX.Element {
  return <View style={[styles.iconSlot, style]}>{children}</View>;
});
GBIcon.displayName = 'GradientButton.Icon';

interface GBSpinnerProps {
  color?: string;
}

const GBSpinner = memo(function GBSpinner({ color }: GBSpinnerProps): React.JSX.Element {
  const { variant } = useContext(GradientButtonContext);
  const { theme } = useUnistyles();
  const resolvedColor = color ?? (variant === 'outline' ? theme.colors.accent : theme.colors.gradientButtonText);
  return <ActivityIndicator size="small" color={resolvedColor} style={styles.loader} />;
});
GBSpinner.displayName = 'GradientButton.Spinner';

// ── Props ───────────────────────────────────────────────────────────────────

export interface GradientButtonProps {
  children: React.ReactNode;
  onPress: () => void;
  colorScheme?: GradientButtonColorScheme;
  variant?: GradientButtonVariant;
  size?: GradientButtonSize;
  disabled?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;

  // ── Legacy monolithic props (backward compat) ──
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const WRAPPER_PADDING = 1.5;

const GLOSS_START = { x: 0.5, y: 0 } as const;
const GLOSS_END   = { x: 0.5, y: 1 } as const;
const GLOSS_LOCATIONS: [number, number, ...number[]] = [0, 0.16, 0.30, 0.43, 0.50, 0.51, 0.62, 0.78, 1.0];

function GradientButtonComponent({
  children,
  onPress,
  colorScheme = 'accent',
  variant = 'filled',
  size = 'lg',
  disabled = false,
  loading = false,
  fullWidth = true,
  leftIcon,
  rightIcon,
  style,
}: GradientButtonProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const isDisabled = disabled || loading;
  const btn = theme.button;

  // Color-scheme-specific layers
  const scheme = btn[colorScheme];

  const innerHeight = size === 'sm' ? 38 : size === 'md' ? 46 : 54;
  const innerRadius = theme.radii.xl;
  const outerRadius = innerRadius + WRAPPER_PADDING;

  const { animatedStyle: pressStyle, pressHandlers } = usePress('primaryCta');

  const uid = useId();
  const baseId = `bg-${uid}`;
  const spotId = `hs-${uid}`;

  // Detect compound mode
  const isCompound = React.Children.toArray(children).some(
    (child) => React.isValidElement(child) && (
      (child.type as { displayName?: string }).displayName?.startsWith('GradientButton.') ?? false
    ),
  );

  const wrapperColors = [
    btn.wrapperStart, btn.wrapperMid, btn.wrapperEnd,
  ] as [string, string, ...string[]];

  const glossColors = btn.glossStops as unknown as [string, string, ...string[]];

  // ── Outline variant ─────────────────────────────────────
  if (variant === 'outline') {
    return (
      <GradientButtonContext.Provider value={{ variant, size }}>
      <Animated.View style={[fullWidth && styles.fullWidth, !isDisabled && pressStyle, style]}>
      <Pressable
        onPress={onPress}
        disabled={isDisabled}
        {...(!isDisabled ? pressHandlers : {})}
        style={[{ opacity: isDisabled ? 0.4 : 1 }]}
        accessibilityRole="button"
        accessibilityState={{ disabled: isDisabled }}
      >
        <LinearGradient
          colors={wrapperColors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.outlineBorder, { height: innerHeight, borderRadius: outerRadius }]}
        >
          <View style={[styles.outlineInner, { borderRadius: innerRadius }]}>
            {isCompound ? (
              <View style={styles.content}>{children}</View>
            ) : loading ? (
              <ActivityIndicator size="small" color={theme.colors.accent} />
            ) : (
              <View style={styles.content}>
                {leftIcon && <View style={styles.iconSlot}>{leftIcon}</View>}
                <Text variant={size === 'sm' ? 'subhead' : 'headline'} style={styles.outlineText}>
                  {children}
                </Text>
                {rightIcon && <View style={styles.iconSlot}>{rightIcon}</View>}
              </View>
            )}
          </View>
        </LinearGradient>
      </Pressable>
      </Animated.View>
      </GradientButtonContext.Provider>
    );
  }

  // ── Filled variant — multi-layer glossy pill ────────────
  return (
    <GradientButtonContext.Provider value={{ variant, size }}>
    <Animated.View style={[fullWidth && styles.fullWidth, !isDisabled && pressStyle, style]}>
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      {...(!isDisabled ? pressHandlers : {})}
      style={[
        {
          opacity: isDisabled ? 0.4 : 1,
        },
        Platform.OS === 'ios'
          ? {
              shadowColor: scheme.glowColor,
              shadowOffset: { width: 0, height: 0 },
              shadowOpacity: btn.glowOpacity,
              shadowRadius: 10,
            }
          : undefined,
      ]}
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled }}
    >
      {/* Layer 0: Dark border wrapper + depth shadow */}
      <LinearGradient
        colors={wrapperColors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[
          styles.wrapper,
          { borderRadius: outerRadius },
          Platform.OS === 'ios'
            ? {
                shadowColor: theme.card.shadowColor,
                shadowOffset: { width: 0, height: 1 },
                shadowOpacity: 0.20,
                shadowRadius: 4,
              }
            : { elevation: 4 },
        ]}
      >
        <View
          style={[
            styles.innerSurface,
            { height: innerHeight, borderRadius: innerRadius },
          ]}
        >
          {/* Layer 1: SVG radial gradient base (10-stop orb) */}
          <View style={[styles.absoluteFill, { borderRadius: innerRadius, overflow: 'hidden' }]}>
            <Svg width="100%" height="100%" style={StyleSheet.absoluteFill}>
              <Defs>
                <RadialGradient
                  id={baseId}
                  cx="35%" cy="42%" rx="90%" ry="120%" fx="35%" fy="42%"
                >
                  <Stop offset="0%"  stopColor={scheme.radialStops[0]} />
                  <Stop offset="12%" stopColor={scheme.radialStops[1]} />
                  <Stop offset="22%" stopColor={scheme.radialStops[2]} />
                  <Stop offset="32%" stopColor={scheme.radialStops[3]} />
                  <Stop offset="40%" stopColor={scheme.radialStops[4]} />
                  <Stop offset="50%" stopColor={scheme.radialStops[5]} />
                  <Stop offset="60%" stopColor={scheme.radialStops[6]} />
                  <Stop offset="72%" stopColor={scheme.radialStops[7]} />
                  <Stop offset="82%" stopColor={scheme.radialStops[8]} />
                  <Stop offset="95%" stopColor={scheme.radialStops[9]} />
                </RadialGradient>
              </Defs>
              <Rect
                x="0" y="0" width="100%" height="100%"
                rx={innerRadius} ry={innerRadius}
                fill={`url(#${baseId})`}
              />
            </Svg>
          </View>

          {/* Layer 2: SVG specular hotspot */}
          <View style={[styles.absoluteFill, { borderRadius: innerRadius, overflow: 'hidden' }]}>
            <Svg width="100%" height="100%" style={StyleSheet.absoluteFill}>
              <Defs>
                <RadialGradient
                  id={spotId}
                  cx="30%" cy="38%" rx="50%" ry="70%" fx="30%" fy="38%"
                >
                  <Stop offset="0%"  stopColor={scheme.hotspotStops[0]} />
                  <Stop offset="30%" stopColor={scheme.hotspotStops[1]} />
                  <Stop offset="55%" stopColor={scheme.hotspotStops[2]} />
                  <Stop offset="75%" stopColor={scheme.hotspotStops[3]} />
                </RadialGradient>
              </Defs>
              <Rect
                x="0" y="0" width="100%" height="100%"
                rx={innerRadius} ry={innerRadius}
                fill={`url(#${spotId})`}
              />
            </Svg>
          </View>

          {/* Layer 3: Linear glass gloss */}
          <LinearGradient
            colors={glossColors}
            locations={GLOSS_LOCATIONS}
            start={GLOSS_START}
            end={GLOSS_END}
            style={[styles.absoluteFill, { borderRadius: innerRadius }]}
          />

          {/* Layer 4a: Top specular edge bar */}
          <View style={[styles.edgeTop, { backgroundColor: btn.edgeTopColor }]} />

          {/* Layer 4b: Bottom dark lip */}
          <View style={[styles.edgeBottom, { backgroundColor: btn.edgeBtmColor }]} />

          {/* Layer 4c: Per-side inner border */}
          <View
            style={[
              styles.innerBorder,
              {
                borderRadius: innerRadius,
                borderTopColor: btn.borderTop,
                borderLeftColor: btn.borderLeft,
                borderRightColor: btn.borderRight,
                borderBottomColor: btn.borderBtm,
              },
            ]}
          />

          {/* Layer 5: Content */}
          {isCompound ? (
            <View style={styles.content}>{children}</View>
          ) : loading ? (
            <ActivityIndicator
              size="small"
              color={theme.colors.gradientButtonText}
              style={styles.loader}
            />
          ) : (
            <View style={styles.content}>
              {leftIcon && <View style={styles.iconSlot}>{leftIcon}</View>}
              <Text
                variant={size === 'sm' ? 'subhead' : 'headline'}
                style={styles.filledText}
              >
                {children}
              </Text>
              {rightIcon && <View style={styles.iconSlot}>{rightIcon}</View>}
            </View>
          )}
        </View>
      </LinearGradient>
    </Pressable>
    </Animated.View>
    </GradientButtonContext.Provider>
  );
}

GradientButtonComponent.displayName = 'GradientButton';

export const GradientButton = Object.assign(memo(GradientButtonComponent), {
  Text: GBText,
  Icon: GBIcon,
  Spinner: GBSpinner,
});

const styles = StyleSheet.create((theme) => ({
  fullWidth: { width: '100%' },

  wrapper: { padding: WRAPPER_PADDING },
  innerSurface: {
    width: '100%',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  absoluteFill: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
  },
  edgeTop: {
    position: 'absolute',
    top: 0, left: theme.spacing.p5, right: theme.spacing.p5,
    height: 1.5, borderRadius: 1, zIndex: 3,
  },
  edgeBottom: {
    position: 'absolute',
    bottom: 0, left: theme.spacing.p5, right: theme.spacing.p5,
    height: 1, borderRadius: 1, zIndex: 3,
  },
  innerBorder: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    borderWidth: 0.5, zIndex: 2,
  },
  loader: { zIndex: 5 },

  outlineBorder: {
    padding: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outlineInner: {
    flex: 1,
    width: '100%',
    backgroundColor: theme.colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.p6,
  },

  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.p2,
    zIndex: 5,
  },
  filledText: {
    ...theme.typography.bodyMedium,
    color: theme.colors.gradientButtonText,
    textAlign: 'center',
  },
  outlineText: {
    color: theme.colors.accent,
    textAlign: 'center',
  },
  iconSlot: {
    width: 20, height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
}));
