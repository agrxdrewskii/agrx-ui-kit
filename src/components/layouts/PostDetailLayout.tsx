// src/components/layouts/PostDetailLayout.tsx
// Tier 2 Layout — Single post detail with comments and reply input

import React, { memo, useCallback, useState } from 'react';
import { View, TextInput, Pressable, KeyboardAvoidingView, Platform } from 'react-native';
import type { ViewStyle } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '../primitives';
import { PostCard } from '../composites/PostCard';
import { Comment } from '../composites/Comment';
import type { CommunityPost } from '../composites/PostCard';
import type { CommentData } from '../composites/Comment';

// ── Types ───────────────────────────────────────────────────────────────────

export interface PostDetailLayoutProps {
  post: CommunityPost;
  comments: CommentData[];
  onLike: (id: string) => void;
  onCommentLike: (id: string) => void;
  onBack?: () => void;
  onPostComment: (content: string) => void;
  onSymbolPress?: (symbol: string) => void;
  style?: ViewStyle;
}

// ── Component ───────────────────────────────────────────────────────────────

function PostDetailLayoutComponent({
  post,
  comments,
  onLike,
  onCommentLike,
  onBack,
  onPostComment,
  onSymbolPress,
  style,
}: PostDetailLayoutProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const insets = useSafeAreaInsets();
  const [commentText, setCommentText] = useState('');

  const handleBack = useCallback(() => {
    onBack?.();
  }, [onBack]);

  const handleLike = useCallback(
    (id: string) => onLike(id),
    [onLike],
  );

  const handleCommentLike = useCallback(
    (id: string) => onCommentLike(id),
    [onCommentLike],
  );

  const handleSymbolPress = useCallback(
    (symbol: string) => onSymbolPress?.(symbol),
    [onSymbolPress],
  );

  const handleSend = useCallback(() => {
    const trimmed = commentText.trim();
    if (trimmed.length > 0) {
      onPostComment(trimmed);
      setCommentText('');
    }
  }, [commentText, onPostComment]);

  const handleChangeText = useCallback((text: string) => {
    setCommentText(text);
  }, []);

  const renderCommentItem = useCallback(
    ({ item }: { item: CommentData }) => (
      <Comment comment={item} onLike={handleCommentLike} />
    ),
    [handleCommentLike],
  );

  const commentKeyExtractor = useCallback(
    (item: CommentData) => item.id,
    [],
  );

  const canSend = commentText.trim().length > 0;

  return (
    <KeyboardAvoidingView
      style={[styles.root, style]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={0}
    >
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + theme.spacing.p2 }]}>
        {onBack && (
          <Pressable
            onPress={handleBack}
            accessibilityLabel="Go back"
            accessibilityRole="button"
            style={styles.backButton}
          >
            <Ionicons name="chevron-back" size={24} color={theme.colors.accent} />
          </Pressable>
        )}
        <Text variant="headline" style={styles.headerTitle}>
          Post
        </Text>
        {/* Spacer to balance back button */}
        {onBack && <View style={styles.backButton} />}
      </View>

      {/* Scrollable content */}
      <View style={styles.scroll}>
        <FlashList
          data={comments}
          renderItem={renderCommentItem}
          keyExtractor={commentKeyExtractor}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View>
              <PostCard
                post={post}
                onLike={handleLike}
                onSymbolPress={handleSymbolPress}
              />
              <Text variant="headline" style={styles.commentsHeader}>
                Comments ({comments.length})
              </Text>
            </View>
          }
          ListFooterComponent={<View style={{ height: theme.spacing.p6 }} />}
        />
      </View>

      {/* Fixed bottom input */}
      <View style={[styles.inputBar, { paddingBottom: insets.bottom + theme.spacing.p2 }]}>
        <TextInput
          style={[styles.commentInput, { color: theme.colors.label }]}
          placeholder="Add a comment..."
          placeholderTextColor={theme.colors.tertiaryLabel}
          value={commentText}
          onChangeText={handleChangeText}
          accessibilityLabel="Comment input"
        />
        <Pressable
          onPress={handleSend}
          disabled={!canSend}
          accessibilityLabel="Send comment"
          accessibilityRole="button"
          style={[
            styles.sendButton,
            { backgroundColor: canSend ? theme.colors.accent : theme.colors.tertiaryBackground },
          ]}
        >
          <Text
            variant="footnote"
            style={{
              color: canSend ? theme.colors.accentButtonText : theme.colors.tertiaryLabel,
              fontFamily: theme.fontFamily.medium,
            }}
          >
            Send
          </Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

PostDetailLayoutComponent.displayName = 'PostDetailLayout';

export const PostDetailLayout = memo(PostDetailLayoutComponent);

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.p4,
    paddingBottom: theme.spacing.p3,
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
    color: theme.colors.headingPrimary,
    textAlign: 'center',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.p4,
    paddingTop: theme.spacing.p4,
  },
  commentsHeader: {
    color: theme.colors.label,
    marginBottom: theme.spacing.p2,
    marginTop: theme.spacing.p5,
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
    paddingHorizontal: theme.spacing.p4,
    paddingTop: theme.spacing.p2,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.separator,
    backgroundColor: theme.colors.background,
  },
  commentInput: {
    flex: 1,
    ...theme.typography.body,
    paddingVertical: theme.spacing.p2,
    paddingHorizontal: theme.spacing.p3,
    backgroundColor: theme.colors.secondaryBackground,
    borderRadius: theme.radii.md,
  },
  sendButton: {
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p2,
    borderRadius: theme.radii.md,
  },
}));
