# PRD: 10_Gamification

## 1. Overview
A gamification system designed to drive user engagement and trading frequency by integrating game-like mechanics into the AGRX platform. This feature aims to make trading more rewarding and enjoyable through leaderboards, challenges, and achievements, fostering a more active and competitive user community.

## 2. User Stories
- As a competitive trader, I want to see my rank on leaderboards so that I can compare my performance against other users.
- As a new user, I want to participate in daily challenges so that I can earn small rewards and learn how to use the platform.
- As a goal-oriented user, I want to unlock achievement badges for reaching milestones so that I can feel a sense of progression and accomplishment.
- As a frequent trader, I want to track my daily activity streak so that I can stay motivated to trade consistently.
- As an engaged user, I want to level up my profile by being active so that I can showcase my experience on the platform.

## 3. Scope
### In Scope
- Weekly and monthly leaderboards for categories including Top Gainers, Most Active, Best Streak, and Top Options.
- Daily trading challenges that reward users with small trading credits (€1-€5).
- A system for awarding and displaying achievement badges.
- A counter and visual icon (flame) for tracking daily activity streaks.
- An XP/leveling system tied to user activity and educational content completion.
- Celebration animations for significant wins and achievements.

### Out of Scope
- Real-money prizes for competitions or leaderboards.
- User-generated challenges or private competitions.
- Direct player-vs-player (PvP) challenges.
- Integration with third-party gaming or social platforms.

## 4. Functional Requirements
- **FR-1: Leaderboards**
  - AC-1.1: The system must generate and display both weekly and monthly leaderboards.
  - AC-1.2: Leaderboards must be available for the following categories: Top Gainers, Most Active, Best Streak, and Top Options.
  - AC-1.3: The currently logged-in user's position must be clearly highlighted on all leaderboards.

- **FR-2: Daily Challenges**
  - AC-2.1: A new trading-related challenge must be available to users every 24 hours.
  - AC-2.2: Upon successful completion of a challenge, the user's account must be automatically credited with a trading bonus valued between €1 and €5.
  - AC-2.3: Users must receive a notification confirming challenge completion and the reward received.

- **FR-3: Achievement Badges**
  - AC-3.1: The system shall award unique badges to users for completing predefined milestones (e.g., 'First Trade', '10-Day Streak').
  - AC-3.2: A dedicated section in the user's profile must display all earned badges.
  - AC-3.3: A brief, celebratory animation must be triggered and displayed upon earning a new badge.

- **FR-4: XP and Leveling System**
  - AC-4.1: Users must earn Experience Points (XP) for performing key actions, such as executing trades, completing challenges, and finishing educational modules.
  - AC-4.2: A user's level must automatically advance upon accumulating a predefined amount of XP.
  - AC-4.3: The user's current level must be visible on their public profile and next to their name on leaderboards.

- **FR-5: Streak Counter**
  - AC-5.1: The system must track the number of consecutive days a user performs an in-app action (e.g., logs in, executes a trade).
  - AC-5.2: The current streak count must be displayed in the UI, accompanied by a flame icon.

## 5. Technical Implementation
See `CLAUDE.md` and `docs/02_Tech_Spec.md` for the complete implementation architecture.

## 6. Component Implementation
This section lists every component required to build this feature. Build them in order: Primitives -> Composites -> Layouts.

### Tier 0: Primitives
- `Card`: Base container for leaderboard entries and challenge descriptions.
- `Icon`: Used for badges, streak flame, and leaderboard rank indicators.
- `Text`: For displaying names, ranks, scores, and descriptions.
- `Button`: For actions like viewing all leaderboards or claiming a challenge.
- `ProgressBar`: To visualize XP progress towards the next level.

### Tier 1: Composites
- `LeaderboardRow`: A component displaying a user's rank, avatar, name, and score.
- `ChallengeCard`: A component detailing a daily challenge, its requirements, and the reward.
- `AchievementBadge`: A component to display a specific badge icon and its name.
- `StreakCounter`: A component showing the flame icon and the number of consecutive days.

### Tier 2: Layouts
- `LeaderboardScreenLayout`: A layout to display the full leaderboards with category filters.
- `ProfileGamificationSection`: A layout section within the user profile to display level, XP, streaks, and earned badges.
