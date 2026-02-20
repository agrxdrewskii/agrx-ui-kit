# PRD: 12_Community_Feed

## 1. Overview
A social media-style feed integrated into the AGRX home screen. It allows users to engage with each other by creating posts, commenting, liking, and tagging specific assets (e.g., $OPAP). This feature aims to build a community, increase user engagement, and provide social context to trading by displaying buy/sell sentiment and trending topics.

## 2. User Stories
- As a trader, I want to see what other users are saying about a stock so that I can gauge market sentiment.
- As a user, I want to share my trading ideas and successes with the community so that I can build my reputation.
- As a new investor, I want to follow discussions on trending assets so that I can discover new trading opportunities.
- As a user, I want to react to posts and comments so that I can express my opinion.
- As a user, I want to tag a specific asset in my post so that other users interested in that asset can easily find my content.

## 3. Scope
### In Scope
- A feed on the home screen showing posts from the community.
- Ability to create text-based posts.
- Ability to tag assets (e.g., "$OPAP") in posts.
- Ability to like and comment on posts.
- Display of buy/sell sentiment on asset detail pages.
- A section for "Trending Topics" or "Trending Assets".
### Out of Scope
- Direct messaging between users.
- Image or video uploads in posts.
- Following specific users.
- Advanced content moderation tools (initially).

## 4. Functional Requirements
- **FR-1: View Community Feed**
  - AC-1.1: The community feed shall be displayed on the main home screen.
  - AC-1.2: The feed shall display posts in reverse chronological order.
  - AC-1.3: Each post in the feed must show the author's username, the post content, timestamp, like count, and comment count.
- **FR-2: Create a Post**
  - AC-2.1: Users must be able to access a "create post" interface from the feed screen.
  - AC-2.2: The post creation interface shall include a text input field.
  - AC-2.3: Users shall be able to tag an asset by using the '$' symbol followed by the ticker (e.g., $OPAP), which should auto-suggest valid assets.
  - AC-2.4: Upon submission, the new post appears at the top of the community feed.
- **FR-3: Interact with Posts**
  - AC-3.1: Users must be able to "like" a post, and the like count should update in real-time.
  - AC-3.2: Users must be able to tap on a post to view it in detail along with its comments.
  - AC-3.3: Users must be able to add comments to a post.
- **FR-4: Asset Sentiment**
  - AC-4.1: On each asset's detail page, a module shall display the community sentiment.
  - AC-4.2: Sentiment shall be calculated based on the number of recent "buy" vs "sell" tags or mentions in the community feed.
- **FR-5: Trending Topics**
  - AC-5.1: A section on the home screen or within the feed shall display a list of trending topics or assets.
  - AC-5.2: Trending topics shall be determined by the frequency of asset tags and mentions in recent posts.

## 5. Technical Implementation
See `CLAUDE.md` and `docs/02_Tech_Spec.md` for the complete implementation architecture.

## 6. Component Implementation
This section lists every component required to build this feature. Build them in order: Primitives -> Composites -> Layouts.

### Tier 0: Primitives
- Button
- Card
- Icon
- Text
- Input
- Avatar

### Tier 1: Composites
- `PostCard` (combining Avatar, Text, Icon buttons for like/comment)
- `Comment` (Avatar, Text)
- `SentimentIndicator` (e.g., a bar showing buy/sell percentage)
- `TrendingTopicsList`
- `PostInput` (Input field with a 'Post' Button)

### Tier 2: Layouts
- `CommunityFeedLayout` (arranges `PostCard` components in a scrollable list)
- `PostDetailLayout` (shows a single `PostCard` and a list of `Comment` components)
