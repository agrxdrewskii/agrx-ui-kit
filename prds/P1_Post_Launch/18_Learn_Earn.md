# PRD: 18_Learn_Earn

## 1. Overview
The Learn & Earn feature is an educational initiative designed to improve user knowledge and confidence in trading on the AGRX platform. It provides users with short, engaging learning modules focused on financial concepts, which are followed by quizzes. Upon successful completion, users are rewarded with trading credits. This feature is crucial for AGRX as it aims to lower the barrier to entry for novice traders, encourage responsible trading practices, and increase user engagement and retention by integrating education directly into the initial user experience.

## 2. User Stories
- As a new user, I want to learn the fundamentals of trading through simple, bite-sized lessons so that I can feel confident enough to start trading.
- As a goal-oriented user, I want to be rewarded with trading credits for completing educational modules so that I feel motivated to learn and have a starting balance to practice with.
- As a first-time user, I want to be introduced to educational content during the onboarding process so that I can learn how to use the platform effectively from the very beginning.

## 3. Scope
### In Scope
- A series of short, text-based educational modules on core trading topics.
- A multiple-choice quiz at the end of each module to test comprehension.
- Issuing trading credit rewards (ranging from €5 to €20) upon successful quiz completion.
- Integration of the Learn & Earn feature into the new user onboarding flow.
- A dedicated area in the app where users can access all Learn & Earn modules at any time.

### Out of Scope
- In-depth, advanced financial courses or certifications.
- Video, audio, or interactive webinar content formats.
- Direct cash rewards; rewards are strictly limited to trading credits.
- User-generated educational content.

## 4. Functional Requirements
- **FR-1: Educational Module Access**
  - AC-1.1: Users can access Learn & Earn modules from a dedicated section within the app.
  - AC-1.2: The Learn & Earn feature is presented as an optional step during the user onboarding sequence.

- **FR-2: Module Content & Quizzes**
  - AC-2.1: Each module shall consist of concise, easy-to-understand content on a specific trading topic.
  - AC-2.2: Each module must conclude with a quiz to assess the user's understanding.
  - AC-2.3: Quizzes must consist of multiple-choice questions.
  - AC-2.4: Users must be able to retake a quiz if they do not pass on the first attempt.

- **FR-3: Reward System**
  - AC-3.1: A user's account must be automatically credited with a specified amount of trading credit immediately after passing a quiz.
  - AC-3.2: The reward amount for each module must be clearly displayed to the user.
  - AC-3.3: A confirmation notification or message must be displayed to the user upon successful completion and reward issuance.

## 5. Technical Implementation
See `CLAUDE.md` and `docs/02_Tech_Spec.md` for the complete implementation architecture.

## 6. Component Implementation
This section lists every component required to build this feature. Build them in order: Primitives -> Composites -> Layouts.

### Tier 0: Primitives
- `Button`: For actions like starting a module, submitting quiz answers, and navigating between modules.
- `Card`: To encapsulate individual modules in a list and to present quiz questions.
- `Icon`: To provide visual feedback (e.g., checkmarks for correct answers, crosses for incorrect ones).
- `Text`: For all informational content, including module text, questions, and answers.
- `ProgressBar`: To show the user's progress within a module or through the entire course.

### Tier 1: Composites
- `ModuleListItem`: A component for the list view, showing the module's title, a brief description, and the reward amount.
- `QuizQuestion`: A component that displays a single quiz question along with its multiple-choice options.
- `RewardConfirmation`: A modal or toast notification that appears after a user successfully completes a module and earns a reward.

### Tier 2: Layouts
- `LearnAndEarnHubLayout`: A screen layout that displays the list of all available and completed educational modules.
- `OnboardingModuleLayout`: A dedicated screen layout within the onboarding flow that introduces the Learn & Earn feature and prompts the user to start their first lesson.
