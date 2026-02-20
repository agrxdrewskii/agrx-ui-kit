// src/components/layouts/CommunityFeedLayout.tsx
// Tier 2 Layout — Full community feed screen

import React, { memo, useCallback } from 'react';
import { View, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '../primitives';
import { PostCard } from '../composites/PostCard';
import { PostInput } from '../composites/PostInput';
import { TrendingTopicsList } from '../composites/TrendingTopicsList';
import type { CommunityPost } from '../composites/PostCard';
import type { TrendingTopic } from '../composites/TrendingTopicsList';

// ── Types ───────────────────────────────────────────────────────────────────

export interface CommunityFeedLayoutProps {
  posts: CommunityPost[];
  topics: TrendingTopic[];
  onLike: (id: string) => void;
  onComment: (id: string) => void;
  onShare: (id: string) => void;
  onPostPress: (id: string) => void;
  onPost: (content: string) => void;
  onTopicPress: (name: string) => void;
  onSymbolPress: (symbol: string) => void;
  onBack?: () => void;
  style?: ViewStyle;
}

// ── Component ───────────────────────────────────────────────────────────────

function CommunityFeedLayoutComponent({
  posts,
  topics,
  onLike,
  onComment,
  onShare,
  onPostPress,
  onPost,
  onTopicPress,
  onSymbolPress,
  onBack,
  style,
}: CommunityFeedLayoutProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const insets = useSafeAreaInsets();

  const handleBack = useCallback(() => {
    onBack?.();
  }, [onBack]);

  const handleLike = useCallback(
    (id: string) => onLike(id),
    [onLike],
  );

  const handleComment = useCallback(
    (id: string) => onComment(id),
    [onComment],
  );

  const handleShare = useCallback(
    (id: string) => onShare(id),
    [onShare],
  );

  const handlePostPress = useCallback(
    (id: string) => onPostPress(id),
    [onPostPress],
  );

  const handlePost = useCallback(
    (content: string) => onPost(content),
    [onPost],
  );

  const handleTopicPress = useCallback(
    (name: string) => onTopicPress(name),
    [onTopicPress],
  );

  const handleSymbolPress = useCallback(
    (symbol: string) => onSymbolPress(symbol),
    [onSymbolPress],
  );

  const renderItem = useCallback(
    ({ item }: { item: CommunityPost }) => (
      <PostCard
        post={item}
        onLike={handleLike}
        onComment={handleComment}
        onShare={handleShare}
        onPress={handlePostPress}
        onSymbolPress={handleSymbolPress}
      />
    ),
    [handleLike, handleComment, handleShare, handlePostPress, handleSymbolPress],
  );

  const keyExtractor = useCallback((item: CommunityPost) => item.id, []);

  const ListHeader = useCallback(
    () => (
      <View style={styles.headerSection}>
        {/* Header */}
        <View style={styles.headerRow}>
          {onBack && (
            <Pressable
              onPress={handleBack}
              style={styles.backButton}
              accessibilityLabel="Go back"
              accessibilityRole="button"
            >
              <Ionicons name="chevron-back" size={24} color={theme.colors.label} />
            </Pressable>
          )}
          <Text variant="title1" style={styles.title}>
            Community
          </Text>
        </View>

        {/* Trending */}
        <TrendingTopicsList topics={topics} onTopicPress={handleTopicPress} />

        {/* Post input */}
        <PostInput onPost={handlePost} />
      </View>
    ),
    [onBack, handleBack, theme.colors.label, topics, handleTopicPress, handlePost],
  );

  const ListFooter = useCallback(
    () => <View style={{ height: insets.bottom + theme.spacing.p6 }} />,
    [insets.bottom, theme.spacing.p6],
  );

  return (
    <View style={[styles.root, style]}>
      <FlashList
        data={posts}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        contentContainerStyle={{
          paddingHorizontal: theme.spacing.p4,
          paddingTop: insets.top + theme.spacing.p4,
        }}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={ListHeader}
        ListFooterComponent={ListFooter}
      />
    </View>
  );
}

CommunityFeedLayoutComponent.displayName = 'CommunityFeedLayout';

export const CommunityFeedLayout = memo(CommunityFeedLayoutComponent);

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  headerSection: {
    gap: theme.spacing.p5,
    paddingBottom: theme.spacing.p3,
  },
  title: {
    color: theme.colors.label,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  backButton: {
    width: theme.sizes.avatarMd,
    height: theme.sizes.avatarMd,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radii.full,
  },

}));
