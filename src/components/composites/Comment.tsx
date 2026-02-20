// src/components/composites/Comment.tsx
// Tier 1 Composite — Comment on a community post

import React, { memo, useCallback, useMemo } from 'react';
import { View, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '../primitives';

// ── Types ───────────────────────────────────────────────────────────────────

export interface CommentData {
  id: string;
  author: { id: string; username: string; avatarUrl?: string };
  content: string;
  createdAt: string;
  likes: number;
  isLikedByCurrentUser: boolean;
}

export interface CommentProps {
  comment: CommentData;
  onLike?: (id: string) => void;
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

// ── Component ───────────────────────────────────────────────────────────────

function CommentComponent({ comment, onLike, style }: CommentProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const handleLike = useCallback(() => {
    onLike?.(comment.id);
  }, [onLike, comment.id]);

  const timeLabel = useMemo(() => formatRelativeTime(comment.createdAt), [comment.createdAt]);

  const initial = comment.author.username.charAt(0).toUpperCase();

  return (
    <View style={[styles.container, style]}>
      {/* Avatar */}
      <View style={styles.avatar}>
        <Text variant="caption1" style={styles.avatarLetter}>
          {initial}
        </Text>
      </View>

      {/* Content block */}
      <View style={styles.content}>
        <Text variant="headline" style={styles.username}>
          {comment.author.username}
        </Text>

        <Text variant="body" style={styles.text}>
          {comment.content}
        </Text>

        <View style={styles.meta}>
          <Text variant="caption1" style={styles.time}>
            {timeLabel}
          </Text>

          <Pressable
            onPress={handleLike}
            style={styles.likeButton}
            accessibilityLabel={`Like comment, ${comment.likes} likes`}
            accessibilityRole="button"
          >
            <Ionicons
              name={comment.isLikedByCurrentUser ? 'heart' : 'heart-outline'}
              size={14}
              color={comment.isLikedByCurrentUser ? theme.colors.accent : theme.colors.secondaryLabel}
            />
            <Text variant="caption2" style={styles.likeCount}>
              {comment.likes}
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

CommentComponent.displayName = 'Comment';

export const Comment = memo(CommentComponent);

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  container: {
    flexDirection: 'row',
    gap: theme.spacing.p3,
    paddingVertical: theme.spacing.p2,
  },
  avatar: {
    width: theme.sizes.avatarSm,
    height: theme.sizes.avatarSm,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.tertiaryBackground,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarLetter: {
    color: theme.colors.label,
    fontFamily: theme.fontFamily.bold,
  },
  content: {
    flex: 1,
    gap: theme.spacing.p1,
  },
  username: {
    color: theme.colors.label,
  },
  text: {
    color: theme.colors.label,
    lineHeight: 20,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
    marginTop: theme.spacing.p1,
  },
  time: {
    color: theme.colors.secondaryLabel,
  },
  likeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p1,
  },
  likeCount: {
    color: theme.colors.secondaryLabel,
  },
}));
