// src/components/composites/ShareCard.tsx
// Tier 1 Composite — Base share card container with AGRX watermark

import React, { memo } from 'react';
import { View, type ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Text, GlassCard } from '../primitives';

export type ShareCardType = 'trade' | 'portfolio' | 'milestone' | 'dividend';
export type ShareTemplate = 'minimal' | 'gradient' | 'chart';

export interface ShareCardData {
  type: ShareCardType;
  symbol?: string;
  pnl: number;
  pnlPercent: number;
  value?: number;
  period?: string;
  milestoneTitle?: string;
  milestoneIcon?: string;
  dividendAmount?: number;
  username: string;
}

export interface ShareCardProps {
  data: ShareCardData;
  template?: ShareTemplate;
  showQR?: boolean;
  showUsername?: boolean;
  children?: React.ReactNode;
  style?: ViewStyle;
}

function ShareCardComponent({
  data,
  showQR = false,
  showUsername = true,
  children,
  style,
}: ShareCardProps): React.JSX.Element {
  return (
    <GlassCard variant="elevated" style={[styles.wrapper, style]}>
      {/* AGRX watermark */}
      <View style={styles.watermark}>
        <Text variant="caption2" style={styles.watermarkText}>
          AGRX
        </Text>
      </View>

      {/* Template content */}
      <View style={styles.content}>{children}</View>

      {/* Bottom row: QR + username */}
      <View style={styles.bottom}>
        {showQR && (
          <View style={styles.qrPlaceholder}>
            <Text variant="caption2" style={styles.qrText}>
              QR
            </Text>
          </View>
        )}
        {showUsername && (
          <Text variant="caption1" style={styles.username}>
            @{data.username}
          </Text>
        )}
      </View>
    </GlassCard>
  );
}

ShareCardComponent.displayName = 'ShareCard';

export const ShareCard = memo(ShareCardComponent);
export default ShareCard;

const styles = StyleSheet.create((theme) => ({
  wrapper: {
    padding: theme.spacing.cardPadding,
    gap: theme.spacing.p3,
  },
  watermark: {
    position: 'absolute',
    top: theme.spacing.p3,
    right: theme.spacing.p3,
    zIndex: 1,
  },
  watermarkText: {
    ...theme.typography.caption2Bold,
    color: theme.colors.tertiaryLabel,
    letterSpacing: 2,
  },
  content: {
    gap: theme.spacing.p3,
  },
  bottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.separator,
    paddingTop: theme.spacing.p3,
  },
  qrPlaceholder: {
    width: 48,
    height: 48,
    borderRadius: theme.radii.sm,
    backgroundColor: theme.colors.tertiaryBackground,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qrText: {
    ...theme.typography.caption2SemiBold,
    color: theme.colors.tertiaryLabel,
  },
  username: {
    color: theme.colors.secondaryLabel,
    marginLeft: 'auto',
  },
}));
