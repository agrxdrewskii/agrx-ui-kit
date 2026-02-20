// src/components/layouts/ShareCardPreviewScreen.tsx
// Tier 2 Layout — Full preview screen for share card customization

import React, { memo, useState, useCallback } from 'react';
import { View, ScrollView, Pressable } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '../primitives';
import { ShareCard, type ShareCardData, type ShareTemplate } from '../composites/ShareCard';
import { ShareCardTemplate } from '../composites/ShareCardTemplate';
import { ShareCardCustomizer } from '../composites/ShareCardCustomizer';
import { ShareButtons } from '../composites/ShareButtons';
import type { SharePlatform } from '../composites/ShareSheet';

export interface ShareCardPreviewScreenProps {
  data: ShareCardData;
  onShare: (platform: SharePlatform) => void;
  onBack?: () => void;
}

function ShareCardPreviewScreenComponent({
  data,
  onShare,
  onBack,
}: ShareCardPreviewScreenProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const insets = useSafeAreaInsets();

  const [selectedTemplate, setSelectedTemplate] = useState<ShareTemplate>('minimal');
  const [showChart, setShowChart] = useState(false);
  const [showUsername, setShowUsername] = useState(true);
  const [showQR, setShowQR] = useState(false);

  const handleBack = useCallback(() => {
    onBack?.();
  }, [onBack]);

  const handleTemplateChange = useCallback((t: ShareTemplate) => {
    setSelectedTemplate(t);
  }, []);

  const handleShowChartChange = useCallback((v: boolean) => {
    setShowChart(v);
  }, []);

  const handleShowUsernameChange = useCallback((v: boolean) => {
    setShowUsername(v);
  }, []);

  const handleShowQRChange = useCallback((v: boolean) => {
    setShowQR(v);
  }, []);

  const handleShare = useCallback(
    (platform: SharePlatform) => {
      onShare(platform);
    },
    [onShare],
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable
          onPress={handleBack}
          style={styles.backButton}
          accessibilityLabel="Go back"
          accessibilityRole="button"
        >
          <Ionicons name="chevron-back" size={24} color={theme.colors.label} />
        </Pressable>
        <Text variant="title3" style={styles.headerTitle}>
          Share Card
        </Text>
        <View style={styles.headerSpacer} />
      </View>

      {/* Scrollable content */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Card preview */}
        <ShareCard
          data={data}
          template={selectedTemplate}
          showQR={showQR}
          showUsername={showUsername}
        >
          <ShareCardTemplate data={data} template={selectedTemplate} />
        </ShareCard>

        {/* Customizer */}
        <ShareCardCustomizer
          selectedTemplate={selectedTemplate}
          onTemplateChange={handleTemplateChange}
          showChart={showChart}
          onShowChartChange={handleShowChartChange}
          showUsername={showUsername}
          onShowUsernameChange={handleShowUsernameChange}
          showQR={showQR}
          onShowQRChange={handleShowQRChange}
        />
      </ScrollView>

      {/* Bottom share buttons */}
      <View style={[styles.bottomBar, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <ShareButtons onShare={handleShare} />
      </View>
    </View>
  );
}

ShareCardPreviewScreenComponent.displayName = 'ShareCardPreviewScreen';
export const ShareCardPreviewScreen = memo(ShareCardPreviewScreenComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p3,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.separator,
  },
  backButton: {
    width: theme.sizes.avatarMd,
    height: theme.sizes.avatarMd,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    ...theme.typography.title3Bold,
    flex: 1,
    color: theme.colors.headingPrimary,
    textAlign: 'center',
  },
  headerSpacer: {
    width: theme.sizes.avatarMd,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: theme.spacing.cardPadding,
    gap: theme.spacing.p4,
  },
  bottomBar: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.separator,
    paddingTop: theme.spacing.p3,
    backgroundColor: theme.colors.secondaryBackground,
  },
}));
