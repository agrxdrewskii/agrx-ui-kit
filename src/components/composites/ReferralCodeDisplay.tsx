// src/components/composites/ReferralCodeDisplay.tsx
// Tier 1 Composite — Referral code card with copy and stats

import React, { memo, useCallback, useState } from 'react';
import { View, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import { Text, GlassCard } from '../primitives';

// ── Types ───────────────────────────────────────────────────────────────────

export interface ReferralStats {
  code: string;
  link: string;
  successfulReferrals: number;
  totalEarnings: number;
}

export interface ReferralCodeDisplayProps {
  stats: ReferralStats;
  onShare?: () => void;
  style?: ViewStyle;
}

// ── Component ───────────────────────────────────────────────────────────────

function ReferralCodeDisplayComponent({
  stats,
  onShare,
  style,
}: ReferralCodeDisplayProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const [codeCopied, setCodeCopied] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  const handleCopyCode = useCallback(async () => {
    await Clipboard.setStringAsync(stats.code);
    setCodeCopied(true);
    setTimeout(() => setCodeCopied(false), 2000);
  }, [stats.code]);

  const handleCopyLink = useCallback(async () => {
    await Clipboard.setStringAsync(stats.link);
    setLinkCopied(true);
    setTimeout(() => setLinkCopied(false), 2000);
  }, [stats.link]);

  const handleShare = useCallback(() => {
    onShare?.();
  }, [onShare]);

  return (
    <GlassCard style={style}>
      <View style={styles.inner}>
        {/* Header */}
        <Text variant="headline" style={styles.header}>
          Your Referral Code
        </Text>

        {/* Code box with copy button */}
        <View style={styles.codeRow}>
          <View style={styles.codeBox}>
            <View style={styles.codeBoxTint} />
            <Text variant="title1" style={styles.codeText}>
              {stats.code}
            </Text>
          </View>
          <Pressable
            onPress={handleCopyCode}
            style={styles.copyButton}
            accessibilityLabel={codeCopied ? 'Code copied' : 'Copy referral code'}
            accessibilityRole="button"
          >
            <Ionicons
              name={codeCopied ? 'checkmark-outline' : 'copy-outline'}
              size={22}
              color={theme.colors.accent}
            />
          </Pressable>
        </View>

        {/* Referral link row */}
        <View style={styles.linkRow}>
          <Text variant="caption1" style={styles.linkText} numberOfLines={1}>
            {stats.link}
          </Text>
          <Pressable
            onPress={handleCopyLink}
            style={styles.linkCopyButton}
            accessibilityLabel={linkCopied ? 'Link copied' : 'Copy referral link'}
            accessibilityRole="button"
          >
            <Ionicons
              name={linkCopied ? 'checkmark-outline' : 'copy-outline'}
              size={16}
              color={theme.colors.accent}
            />
            <Text variant="caption1" style={styles.linkCopyLabel}>
              {linkCopied ? 'Copied' : 'Copy'}
            </Text>
          </Pressable>
        </View>

        {/* Stats row */}
        <View style={styles.statsRow}>
          <View style={styles.statColumn}>
            <Text variant="title2" style={styles.statValueAccent}>
              {stats.successfulReferrals}
            </Text>
            <Text variant="caption1" style={styles.statLabel}>
              Referrals
            </Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statColumn}>
            <Text variant="title2" style={styles.statValueGain}>
              €{stats.totalEarnings}
            </Text>
            <Text variant="caption1" style={styles.statLabel}>
              Earned
            </Text>
          </View>
        </View>

        {/* Share button */}
        {onShare && (
          <Pressable
            onPress={handleShare}
            style={styles.shareButton}
            accessibilityLabel="Share referral code"
            accessibilityRole="button"
          >
            <Ionicons name="share-outline" size={20} color={theme.colors.accentButtonText} />
            <Text variant="headline" style={styles.shareButtonText}>
              Share
            </Text>
          </Pressable>
        )}
      </View>
    </GlassCard>
  );
}

ReferralCodeDisplayComponent.displayName = 'ReferralCodeDisplay';

export const ReferralCodeDisplay = memo(ReferralCodeDisplayComponent);

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  inner: {
    gap: theme.spacing.p4,
  },
  header: {
    color: theme.colors.label,
  },
  codeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
  },
  codeBox: {
    flex: 1,
    paddingVertical: theme.spacing.p4,
    borderRadius: theme.radii.md,
    borderWidth: 1,
    borderColor: theme.colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  codeBoxTint: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: theme.colors.accent,
    opacity: 0.08,
  },
  codeText: {
    color: theme.colors.accent,
    fontFamily: theme.fontFamily.bold,
    letterSpacing: 3,
  },
  copyButton: {
    width: 48,
    height: 48,
    borderRadius: theme.radii.md,
    backgroundColor: theme.colors.tertiaryBackground,
    alignItems: 'center',
    justifyContent: 'center',
  },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
    paddingVertical: theme.spacing.p2,
    paddingHorizontal: theme.spacing.p3,
    backgroundColor: theme.colors.tertiaryBackground,
    borderRadius: theme.radii.sm,
  },
  linkText: {
    flex: 1,
    color: theme.colors.secondaryLabel,
  },
  linkCopyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p1,
    flexShrink: 0,
  },
  linkCopyLabel: {
    color: theme.colors.accent,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingTop: theme.spacing.p3,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.separator,
  },
  statColumn: {
    alignItems: 'center',
    gap: theme.spacing.p1,
  },
  statValueAccent: {
    color: theme.colors.accent,
    fontFamily: theme.fontFamily.bold,
  },
  statValueGain: {
    color: theme.colors.gain,
    fontFamily: theme.fontFamily.bold,
  },
  statLabel: {
    color: theme.colors.secondaryLabel,
  },
  statDivider: {
    width: 1,
    height: 32,
    backgroundColor: theme.colors.separator,
  },
  shareButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.p2,
    paddingVertical: theme.spacing.p3,
    backgroundColor: theme.colors.accent,
    borderRadius: theme.radii.md,
  },
  shareButtonText: {
    color: theme.colors.accentButtonText,
  },
}));
