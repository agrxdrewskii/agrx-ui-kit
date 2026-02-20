// app/share-card.tsx
// Screen route — P&L Share Card with mock data

import React, { useState, useCallback } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { useRouter } from 'expo-router';
import { ShareCardPreviewScreen } from '@/components/layouts/ShareCardPreviewScreen';
import { ShareSuccessModal } from '@/components/layouts/ShareSuccessModal';
import type { ShareCardData } from '@/components/composites/ShareCard';
import type { SharePlatform } from '@/components/composites/ShareSheet';
import { TabErrorBoundary } from '@/components/composites/TabErrorBoundary' ; 

const MOCK_DATA: ShareCardData = {
  type: 'trade',
  symbol: 'OPAP',
  pnl: 342.15,
  pnlPercent: 8.2,
  value: 4532.15,
  period: 'Today',
  username: 'trader_andreas',
};

export default function ShareCardScreen() {
  const router = useRouter();
  const [successModalVisible, setSuccessModalVisible] = useState(false);
  const [selectedPlatform, setSelectedPlatform] = useState<string>('');

  const handleShare = useCallback((platform: SharePlatform) => {
    setSelectedPlatform(platform);
    setSuccessModalVisible(true);
  }, []);

  const handleDone = useCallback(() => {
    setSuccessModalVisible(false);
  }, []);

  const handleBack = useCallback(() => {
    if (router.canGoBack()) router.back();
  }, [router]);

  return (
    <TabErrorBoundary tabName="Share Card">
      <View style={styles.container} accessibilityLabel="Share Card screen" accessibilityRole="none">
        <ShareCardPreviewScreen data={MOCK_DATA} onShare={handleShare} onBack={handleBack} />
  
        <ShareSuccessModal
          visible={successModalVisible}
          platform={selectedPlatform}
          onDone={handleDone}
        />
      </View>
    </TabErrorBoundary>
  );
}

const styles = StyleSheet.create((_theme) => ({
  container: {
    flex: 1,
  },
}));
