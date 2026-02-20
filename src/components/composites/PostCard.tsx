// src/components/composites/PostCard.tsx
// Tier 1 Composite — Community feed post card with ticker highlighting

import React, { memo, useCallback, useMemo } from 'react';
import { View, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard } from '../primitives';

// ── Types ───────────────────────────────────────────────────────────────────

export interface CommunityPost {
  id: string;
  author: { id: string; username: string; avatarUrl?: string };
  content: string;
  taggedSymbol?: string;
  likes: number;
  comments: number;
  createdAt: string;
  isLikedByCurrentUser: boolean;
}

export interface PostCardProps {
  post: CommunityPost;
  onLike?: (id: string) => void;
  onComment?: (id: string) => void;
  onShare?: (id: string) => void;
  onPress?: (id: string) => void;
  onSymbolPress?: (symbol: string) => void;
  style?: ViewStyle;
}

// ── Helpers ─────────────────────────────────────────────────────────────────

function formatRelativeTime(iso: string): string {
  const now = Date.now();
  const then = new Date(iso).getTime();
  const diffMs = now - then;
  const minutes = Math.floor(diffMs / 60_000);
  const hours = Math.floor(diffMs / 3_600_000);
  const days = Math.floor(diffMs / 86_400_000);

  if (days > 0) return `${days}d ago`;
  if (hours > 0) return `${hours}h ago`;
  if (minutes > 0) return `${minutes}m ago`;
  return 'now';
}

/** Split content into text and $TICKER tokens */
function tokenize(content: string): Array<{ key: string; text: string; isTicker: boolean }> {
  const parts: Array<{ key: string; text: string; isTicker: boolean }> = [];
  const regex = /(\$[A-Z][A-Z0-9]{0,9})/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null = regex.exec(content);

  while (match !== null) {
    if (match.index > lastIndex) {
      const segment = content.slice(lastIndex, match.index);
      parts.push({ key: `t-${lastIndex}`, text: segment, isTicker: false });
    }
    parts.push({ key: `tk-${match.index}`, text: match[1]!, isTicker: true });
    lastIndex = regex.lastIndex;
    match = regex.exec(content);
  }

  if (lastIndex < content.length) {
    parts.push({ key: `t-${lastIndex}`, text: content.slice(lastIndex), isTicker: false });
  }

  return parts;
}

// ── Component ───────────────────────────────────────────────────────────────

function PostCardComponent({
  post,
  onLike,
  onComment,
  onShare,
  onPress,
  onSymbolPress,
  style,
}: PostCardProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const handlePress = useCallback(() => {
    onPress?.(post.id);
  }, [onPress, post.id]);

  const handleLike = useCallback(() => {
    onLike?.(post.id);
  }, [onLike, post.id]);

  const handleComment = useCallback(() => {
    onComment?.(post.id);
  }, [onComment, post.id]);

  const handleShare = useCallback(() => {
    onShare?.(post.id);
  }, [onShare, post.id]);

  const handleSymbolPress = useCallback(() => {
    if (post.taggedSymbol) onSymbolPress?.(post.taggedSymbol);
  }, [onSymbolPress, post.taggedSymbol]);

  const timeLabel = useMemo(() => formatRelativeTime(post.createdAt), [post.createdAt]);

  const contentTokens = useMemo(() => tokenize(post.content), [post.content]);

  const initial = post.author.username.charAt(0).toUpperCase();

  const card = (
    <GlassCard style={[styles.card, style]}>
      {/* Header: avatar + username + time */}
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text variant="headline" style={styles.avatarLetter}>
            {initial}
          </Text>
        </View>

        <View style={styles.headerInfo}>
          <Text variant="headline" style={styles.username}>
            {post.author.username}
          </Text>
          <Text variant="caption1" style={styles.time}>
            {timeLabel}
          </Text>
        </View>
      </View>

      {/* Content with highlighted tickers */}
      <Text variant="body" style={styles.content}>
        {contentTokens.map((token) =>
          token.isTicker ? (
            <Text
              key={token.key}
              variant="body"
              style={{ color: theme.colors.accent, fontFamily: theme.fontFamily.medium }}
            >
              {token.text}
            </Text>
          ) : (
            <React.Fragment key={token.key}>{token.text}</React.Fragment>
          ),
        )}
      </Text>

      {/* Tagged symbol chip */}
      {post.taggedSymbol && onSymbolPress && (
        <Pressable
          onPress={handleSymbolPress}
          accessibilityLabel={`View ${post.taggedSymbol}`}
          accessibilityRole="button"
        >
          <View style={styles.symbolChip}>
            <Text variant="caption1" style={styles.symbolChipText}>
              ${post.taggedSymbol}
            </Text>
          </View>
        </Pressable>
      )}

      {/* Action row */}
      <View style={styles.actions}>
        <Pressable
          onPress={handleLike}
          style={styles.actionButton}
          accessibilityLabel={`Like post, ${post.likes} likes`}
          accessibilityRole="button"
        >
          <Ionicons
            name={post.isLikedByCurrentUser ? 'heart' : 'heart-outline'}
            size={18}
            color={post.isLikedByCurrentUser ? theme.colors.accent : theme.colors.secondaryLabel}
          />
          <Text variant="caption1" style={styles.actionCount}>
            {post.likes}
          </Text>
        </Pressable>

        <Pressable
          onPress={handleComment}
          style={styles.actionButton}
          accessibilityLabel={`Comment on post, ${post.comments} comments`}
          accessibilityRole="button"
        >
          <Ionicons name="chatbubble-outline" size={18} color={theme.colors.secondaryLabel} />
          <Text variant="caption1" style={styles.actionCount}>
            {post.comments}
          </Text>
        </Pressable>

        <Pressable
          onPress={handleShare}
          style={styles.actionButton}
          accessibilityLabel="Share post"
          accessibilityRole="button"
        >
          <Ionicons name="share-outline" size={18} color={theme.colors.secondaryLabel} />
        </Pressable>
      </View>
    </GlassCard>
  );

  if (onPress) {
    return (
      <Pressable
        onPress={handlePress}
        accessibilityLabel={`Post by ${post.author.username}`}
        accessibilityRole="button"
      >
        {card}
      </Pressable>
    );
  }

  return card;
}

PostCardComponent.displayName = 'PostCard';

export const PostCard = memo(PostCardComponent);

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  card: {
    gap: theme.spacing.p3,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
  },
  avatar: {
    width: theme.sizes.avatarMd,
    height: theme.sizes.avatarMd,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.tertiaryBackground,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarLetter: {
    color: theme.colors.label,
    fontFamily: theme.fontFamily.bold,
  },
  headerInfo: {
    flex: 1,
    gap: theme.spacing.p0_5,
  },
  username: {
    color: theme.colors.label,
  },
  time: {
    color: theme.colors.secondaryLabel,
  },
  content: {
    color: theme.colors.label,
    lineHeight: 22,
  },
  symbolChip: {
    alignSelf: 'flex-start',
    paddingHorizontal: theme.spacing.p2,
    paddingVertical: theme.spacing.p1,
    borderRadius: theme.radii.sm,
    backgroundColor: theme.colors.tertiaryBackground,
  },
  symbolChipText: {
    color: theme.colors.accent,
    fontFamily: theme.fontFamily.medium,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p5,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p1,
  },
  actionCount: {
    color: theme.colors.secondaryLabel,
  },
}));
