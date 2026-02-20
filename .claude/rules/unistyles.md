'''
# Unistyles v3: The Law

**This is not optional.** All styling in this project is governed by Unistyles v3. Failure to follow these rules will break the build.

---

## Rule 1: Imports

- **ALWAYS** import `StyleSheet` and `useUnistyles` from `react-native-unistyles`.
- **NEVER** import `StyleSheet` from `react-native`.

```typescript
// Correct ✅
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

// Incorrect ❌
import { StyleSheet } from 'react-native';
```

---

## Rule 2: Creating Stylesheets

- **ALWAYS** use the `StyleSheet.create(theme => ({...}))` callback to access theme tokens.
- **NEVER** create a static stylesheet with hardcoded values.

```typescript
// Correct ✅
const styles = StyleSheet.create(theme => ({
  container: {
    backgroundColor: theme.colors.background,
    padding: theme.spacing.p4,
  },
}));

// Incorrect ❌
const styles = StyleSheet.create({
  container: {
    backgroundColor: '#0F0F10',
    padding: 16,
  },
});
```

---

## Rule 3: Accessing Theme in Component Logic

- **ALWAYS** use the `useUnistyles` hook for accessing theme tokens inside your component's logic (e.g., for props).
- **NEVER** use this hook inside `StyleSheet.create`.

```typescript
// Correct ✅
export function MyComponent() {
  const { theme } = useUnistyles();

  return <Icon name="close" color={theme.colors.label} />;
}
```

---

## Rule 4: Variants

- **ALWAYS** define variants inside the style object they apply to, under a `variants: {}` key.
- **ALWAYS** use the `styles.useVariants()` hook inside the component to apply them.
- **NEVER** use the v2 `useStyles()` hook.

See the `CODE_TEMPLATES.md` file for the exact pattern.

---

## Forbidden APIs

The following APIs are **strictly forbidden** and will be caught by validation checks:

- `createStyleSheet` (legacy v2 API)
- `useStyles` (legacy v2 API)
- `useTheme` (does not exist)
- `onTouchEnd` on a `<View>` (use `<Pressable>`)
'''
