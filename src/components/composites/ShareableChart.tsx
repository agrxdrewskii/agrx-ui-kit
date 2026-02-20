// src/components/composites/ShareableChart.tsx
// Tier 1 Composite — Wraps chart content with screenshot + sharing capability

import React, { memo, useRef, useState, useCallback } from 'react';
import { View, Pressable, ActivityIndicator } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import * as Sharing from 'expo-sharing';
import { captureRef } from 'react-native-view-shot';
import { Text } from '../primitives';

export interface ShareableChartProps {
  children: React.ReactNode;
  assetName?: string;
  watermark?: string;
}

function ShareableChartComponent({
  children,
  assetName = 'AGRX',
  watermark = 'Powered by AGRX',
}: ShareableChartProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const chartRef = useRef<View>(null);
  const [isSharing, setIsSharing] = useState(false);

  const handleShare = useCallback(async () => {
    if (isSharing) return;
    setIsSharing(true);
    try {
      if (chartRef.current) {
        const uri = await captureRef(chartRef, {
          format: 'png',
          quality: 1,
        });

        if (await Sharing.isAvailableAsync()) {
          await Sharing.shareAsync(uri, {
            mimeType: 'image/png',
            dialogTitle: `Share ${assetName} Chart`,
          });
        }
      }
    } catch (error) {
      console.error('Error sharing chart:', error);
    } finally {
      setIsSharing(false);
    }
  }, [assetName, isSharing]);

  return (
    <View style={styles.container}>
      <View ref={chartRef} collapsable={false} style={styles.chartWrapper}>
        {children}
        <View style={styles.watermark}>
          <Text variant="caption2" style={styles.watermarkText}>
            {watermark}
          </Text>
        </View>
      </View>

      <Pressable
        onPress={handleShare}
        disabled={isSharing}
        style={({ pressed }) => [
          styles.shareButton,
          {
            backgroundColor: pressed
              ? theme.colors.tertiaryBackground
              : theme.colors.secondaryBackground,
            opacity: isSharing ? 0.5 : 1,
          },
        ]}
        accessibilityLabel={`Share ${assetName} chart`}
        accessibilityRole="button"
      >
        {isSharing ? (
          <ActivityIndicator size="small" color={theme.colors.accent} />
        ) : (
          <>
            <Ionicons
              name="share-outline"
              size={18}
              color={theme.colors.label}
            />
            <Text variant="callout" style={styles.shareButtonText}>
              Share Chart
            </Text>
          </>
        )}
      </Pressable>
    </View>
  );
}

ShareableChartComponent.displayName = 'ShareableChart';

export const ShareableChart = memo(ShareableChartComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    gap: theme.spacing.p3,
  },
  chartWrapper: {
    position: 'relative',
  },
  watermark: {
    position: 'absolute',
    bottom: theme.spacing.p3,
    right: theme.spacing.p3,
    paddingHorizontal: theme.spacing.p2,
    paddingVertical: theme.spacing.p1,
    backgroundColor: theme.colors.overlay,
    borderRadius: theme.radii.sm,
  },
  watermarkText: {
    color: theme.colors.accentButtonText,
  },
  shareButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: theme.spacing.p3,
    paddingHorizontal: theme.spacing.p4,
    borderRadius: theme.radii.md,
    borderWidth: 0.5,
    borderColor: theme.colors.separator,
    gap: theme.spacing.p2,
  },
  shareButtonText: {
    ...theme.typography.calloutSemiBold,
    color: theme.colors.label,
  },
}));
