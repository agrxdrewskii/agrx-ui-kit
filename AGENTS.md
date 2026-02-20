# AGENTS.md — Agentic Coding Guide

This file provides coding guidelines and commands for AI agents working in the AGRX codebase.

---

## 1. Commands

### Development
```bash
npm start           # Start Expo dev server
npm run android     # Build and run Android app
npm run ios         # Build and run iOS app
npm run web         # Run web (Expo)
```

### Testing
```bash
npm test            # Run all tests
npm run test:watch  # Run tests in watch mode
npm test -- path/to/test.test.ts      # Run single test file
npm test -- -t "test name"            # Run tests matching name pattern
npm test -- --coverage                # Run with coverage
```

### Linting & Formatting
```bash
npm run lint       # Run ESLint on src/ and app/
npm run lint:fix   # Auto-fix lint issues
npm run format     # Format with Prettier
npm run typecheck  # TypeScript type checking
```

---

## 2. Project Structure

```
src/
├── components/
│   ├── primitives/     # Tier 0: atoms (Text, Button, Card, Input)
│   ├── composites/     # Tier 1: molecules (ThemeSelector, Chart)
│   ├── layouts/        # Tier 2: screen layouts
│   └── navigation/     # Navigation components (FloatingTabBar)
├── stores/             # Zustand stores (UI state only)
├── hooks/              # Custom React hooks
├── theme/              # Theme tokens and registration
app/                   # Expo Router routes (file-based routing)
```

---

## 3. TypeScript Configuration

- **Strict mode enabled** — all TypeScript rules are enforced
- **Path alias**: `@/*` maps to `src/*`
  - Correct: `import { Button } from '@/components/primitives/Button'`
  - Wrong: `import { Button } from '@/src/components/primitives/Button'`
- **noUncheckedIndexedAccess**: array access returns `T | undefined`

---

## 4. Import Rules

### Order (grouped, each group separated by blank line):
1. React imports (`react`)
2. React Native core (`react-native`)
3. Third-party libraries (expo, react-native-*, etc.)
4. Internal aliased imports (`@/components`, `@/stores`, `@/hooks`)
5. Relative imports (`./`, `../`)

### Example:
```typescript
import React, { memo, useCallback } from 'react';
import { View, Pressable } from 'react-native';
import Animated from 'react-native-reanimated';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text } from '@/components/primitives/Text';
import { Button } from '@/components/primitives/Button';
import { useThemeStore } from '@/stores/useThemeStore';
import { usePress } from '@/hooks/usePress';

import { styles } from './MyComponent.styles';
```

---

## 5. Component Patterns

### Memoization (MANDATORY)
All exported components must be wrapped with `memo`:
```typescript
function MyComponent({ title }: MyComponentProps): React.JSX.Element {
  // ...
}
MyComponent.displayName = 'MyComponent';
export const MyComponent = memo(MyComponent);
```

### Compound Components
Use context + object assignment:
```typescript
const MyContext = createContext<MyContextValue>({ variant: 'default' });

function MyComponentInner({ ... }): React.JSX.Element { ... }
MyComponentInner.displayName = 'MyComponent';

export const MyComponent = Object.assign(memo(MyComponentInner), {
  Item: MyItemComponent,
  Header: MyHeaderComponent,
});
```

### Props Interface
```typescript
export interface MyComponentProps {
  children: React.ReactNode;
  title: string;
  variant?: 'primary' | 'secondary';  // Optional with default
  onPress: () => void;                 // Required callback
  disabled?: boolean;
  style?: ViewStyle;
}
```

---

## 6. Styling Rules

### Use ONLY react-native-unistyles
```typescript
import { StyleSheet } from 'react-native-unistyles';

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: theme.spacing.p4,
  },
}));
```

### NEVER use:
- `StyleSheet` from `react-native`
- Hardcoded colors (`#FFFFFF`, `white`)
- Hardcoded pixel values (`16`, `marginTop: 20`)
- Use theme tokens: `theme.colors.*`, `theme.spacing.*`, `theme.radii.*`

---

## 7. Naming Conventions

| Type | Convention | Example |
|------|------------|---------|
| Components (files) | PascalCase | `Button.tsx`, `ScreenContainer.tsx` |
| Hooks | camelCase, `use` prefix | `usePress.ts`, `useThemeStore.ts` |
| Stores | camelCase, `use` prefix + `Store` suffix | `useThemeStore.ts` |
| Types/Interfaces | PascalCase | `ButtonProps`, `ThemeState` |
| Constants | SCREAMING_SNAKE_CASE | `TAB_BAR_TOTAL_HEIGHT` |
| Styles object | `styles` | `const styles = StyleSheet.create(...)` |

---

## 8. Error Handling

### NEVER use empty catch blocks:
```typescript
// WRONG
try { doSomething(); } catch (e) {}

// CORRECT
try { doSomething(); } catch (error) {
  console.error('Failed to do something:', error);
}
```

### NEVER suppress types:
- Never use `as any`, `as unknown`, `@ts-ignore`, `@ts-expect-error`
- If types are wrong, fix the types

---

## 9. Accessibility

Every interactive element must have:
```typescript
<Pressable
  onPress={onPress}
  accessibilityRole="button"
  accessibilityLabel="Submit form"
  accessibilityState={{ disabled: isDisabled }}
>
```

---

## 10. Testing

### Test file location
Place tests next to source files:
```
src/components/primitives/Button.tsx
src/components/primitives/Button.test.tsx
```

### Test patterns
- Use `@testing-library/react-native`
- Use `jest-expo` preset (already configured)

---

## 11. Prettier Configuration

```json
{
  "semi": true,
  "singleQuote": true,
  "trailingComma": "all",
  "printWidth": 100,
  "tabWidth": 2,
  "bracketSpacing": true,
  "arrowParens": "always"
}
```

---

## 12. ESLint Rules

Key enforced rules:
- `react-hooks/rules-of-hooks`: error
- `@typescript-eslint/no-explicit-any`: error
- `@typescript-eslint/no-unused-vars`: warn
- `no-console`: warn (allows `warn` and `error`)

---

## 13. Dependency Rules

### Preferred:
- `react-native-unistyles` for styling (NOT `StyleSheet` from `react-native`)
- `zustand` for state management
- `@shopify/flash-list` for lists (NOT `FlatList`)
- `react-native-reanimated` for animations
- `@gorhom/bottom-sheet` for bottom sheets
- `@gorhom/portal` for portals

### Avoid:
- `StyleSheet` from `react-native`
- `FlatList` (use FlashList)
- Direct `View` with `onTouchEnd` (use `Pressable` with `onPress`)
- Hardcoded colors/values

---

## 14. Zustand Store Pattern

```typescript
import { create } from 'zustand';

interface MyState {
  value: string;
}

interface MyActions {
  setValue: (value: string) => void;
}

export const useMyStore = create<MyState & MyActions>()((set) => ({
  value: 'default',
  setValue: (value) => set({ value }),
}));
```

---

## 15. Common Pitfalls

| Issue | Solution |
|-------|----------|
| Component not re-rendering | Wrap in `memo`, use `useCallback` for callbacks |
| List scrolling janky | Use `@shopify/flash-list` instead of `FlatList` |
| Animation janky | Use `react-native-reanimated`, avoid `Animated.View` from `react-native` |
| Theme not working | Use `useUnistyles()` hook, not `useTheme()` |
| Type errors | Fix types, never suppress with `as any` |
| Tests failing | Run `npm test -- path/to/test --verbose` for details |
