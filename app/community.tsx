// app/community.tsx
// Feature 12 — Community Feed screen with mock data

import React, { useCallback, useState } from 'react';
import { Alert, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles' ; 
import { useRouter } from 'expo-router';
import { CommunityFeedLayout } from '@/components/layouts/CommunityFeedLayout';
import type { CommunityPost } from '@/components/composites/PostCard';
import type { TrendingTopic } from '@/components/composites/TrendingTopicsList';
import { TabErrorBoundary } from '@/components/composites/TabErrorBoundary' ; 

// ── Mock Data ───────────────────────────────────────────────────────────────

const MOCK_POSTS: CommunityPost[] = [
  {
    id: 'p1',
    author: { id: 'u1', username: 'greektrader42' },
    content: 'Just bought more $OPAP before earnings. Dividend play looking strong! 🎯',
    taggedSymbol: 'OPAP',
    likes: 24,
    comments: 8,
    createdAt: new Date(Date.now() - 2 * 3_600_000).toISOString(),
    isLikedByCurrentUser: false,
  },
  {
    id: 'p2',
    author: { id: 'u2', username: 'athensInvestor' },
    content: 'Anyone watching $ALPHA today? Banking sector looking bullish',
    taggedSymbol: 'ALPHA',
    likes: 15,
    comments: 3,
    createdAt: new Date(Date.now() - 5 * 3_600_000).toISOString(),
    isLikedByCurrentUser: false,
  },
  {
    id: 'p3',
    author: { id: 'u3', username: 'optionsQueen' },
    content: 'FTSE25 breaking resistance at 1430. Time for calls?',
    likes: 42,
    comments: 12,
    createdAt: new Date(Date.now() - 8 * 3_600_000).toISOString(),
    isLikedByCurrentUser: true,
  },
  {
    id: 'p4',
    author: { id: 'u4', username: 'steadyGains' },
    content: 'My portfolio is up 12% this month thanks to $EUROB',
    taggedSymbol: 'EUROB',
    likes: 31,
    comments: 6,
    createdAt: new Date(Date.now() - 24 * 3_600_000).toISOString(),
    isLikedByCurrentUser: false,
  },
  {
    id: 'p5',
    author: { id: 'u5', username: 'newTrader2026' },
    content: 'New to AGRX! Any tips for a beginner?',
    likes: 18,
    comments: 15,
    createdAt: new Date(Date.now() - 48 * 3_600_000).toISOString(),
    isLikedByCurrentUser: false,
  },
];

const MOCK_TOPICS: TrendingTopic[] = [
  { name: '$OPAP', postCount: 45, isAsset: true },
  { name: '$ALPHA', postCount: 32, isAsset: true },
  { name: 'Earnings Season', postCount: 28, isAsset: false },
  { name: 'FTSE25 Breakout', postCount: 22, isAsset: false },
];

// ── Screen ──────────────────────────────────────────────────────────────────

export default function CommunityScreen() {
  const router = useRouter();
  const [posts, setPosts] = useState(MOCK_POSTS);

  const handleLike = useCallback((id: string) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              isLikedByCurrentUser: !p.isLikedByCurrentUser,
              likes: p.isLikedByCurrentUser ? p.likes - 1 : p.likes + 1,
            }
          : p,
      ),
    );
  }, []);

  const handleComment = useCallback((_id: string) => {
    Alert.alert('Comments', 'Opening comments...');
  }, []);

  const handleShare = useCallback((_id: string) => {
    Alert.alert('Share', 'Share sheet opening...');
  }, []);

  const handlePostPress = useCallback((_id: string) => {
    Alert.alert('Comments', 'Opening comments...');
  }, []);

  const handlePost = useCallback((_content: string) => {
    Alert.alert('Posted', 'Your post has been published!');
  }, []);

  const handleTopicPress = useCallback((name: string) => {
    Alert.alert('Topic', 'Filtering by ' + name);
  }, []);

  const handleSymbolPress = useCallback(
    (symbol: string) => {
      router.push({ pathname: '/market-data', params: { symbol } });
    },
    [router],
  );

  const handleBack = useCallback(() => {
    router.back();
  }, [router]);

  return (
    <TabErrorBoundary tabName="Community">
      <View style={styles.root} accessibilityLabel="Community screen" accessibilityRole="none">
        <CommunityFeedLayout
          posts={posts}
          topics={MOCK_TOPICS}
          onLike={handleLike}
          onComment={handleComment}
          onShare={handleShare}
          onPostPress={handlePostPress}
          onPost={handlePost}
          onTopicPress={handleTopicPress}
          onSymbolPress={handleSymbolPress}
          onBack={handleBack}
        />
      </View>
    </TabErrorBoundary>
  );
}

const styles = StyleSheet.create((_theme) => ({
  root: {
    flex: 1,
  },
})) ; 
