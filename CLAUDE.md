# CLAUDE.md — AGRX Build Guide

**Version:** 7.0 (Unambiguous Rewrite)

---

## How to Build a Feature's UI

```
/build-ui 04
```

This runs the **v5 build workflow**: generate a `TODO.md` plan, then **create or rewrite** all necessary files. **Your job is to build, not to verify.**

## Before You Write Any Code

**Read `.claude/reference/GOLDEN_REFERENCE.md` first.** It contains verified, working code for every pattern you will need. Copy these patterns exactly. Do not improvise.

## Project Structure

```
.claude/
  reference/GOLDEN_REFERENCE.md     ← Verified working code patterns (v6)
  reference/CODE_TEMPLATES.md       ← Copy-paste templates for new files (v3)
  reference/COMPONENT_CATALOG.md    ← All existing components (auto-generated)
  reference/SCREEN_BLUEPRINTS.md    ← High-level screen composition guides
  rules/unistyles.md                ← StyleSheet & hook rules (auto-loaded)
  rules/tokens.md                   ← Valid token names (auto-loaded)
  rules/design-system.md            ← Aesthetic, performance, a11y rules (auto-loaded)
  skills/build-ui/SKILL.md          ← The /build-ui workflow (v5 - Unambiguous Rewrite)

docs/
  01_Project_Manifest.md            ← Build order
  02_Tech_Spec.md                   ← Architecture
  03_Design_System_Guide.md         ← Treva-inspired v5 design system
  04_Data_Models.md                 ← TypeScript interfaces

prds/                               ← Feature requirements (one per feature)
src/components/primitives/          ← Tier 0: atoms (Text, Button, Card, GlassCard, Input)
src/components/composites/          ← Tier 1: molecules (ThemeSelector, Chart)
src/components/layouts/             ← Tier 2: page layouts
src/components/navigation/          ← FloatingTabBar and navigation components
src/stores/                         ← Zustand stores (UI state only)
src/theme/                          ← Theme tokens and registration
app/                                ← Expo Router routes
```

## The 5 Laws of AGRX UI

1. **`StyleSheet` from `react-native-unistyles`** — never from `react-native`.
2. **Use only valid tokens** — `theme.colors.label` exists, `theme.colors.white` does not.
3. **Memoize and stabilize** — wrap components in `memo`, callbacks in `useCallback`, lists in `FlashList`.
4. **Accessibility is mandatory** — every `Pressable` and `Button` gets `accessibilityLabel` and `accessibilityRole`.
5. **Self-validate before committing** — run the validation suite in the `/build-ui` skill. Fix everything. Then commit.

## Do Not

- **Use the `build-feature` skill.** It is deprecated and will fail.
- Use `useTheme`, `createStyleSheet`, `useStyles`, or `useColors` (forbidden APIs)
- Use `onTouchEnd` on `<View>` (use `<Pressable onPress>`)
- Use hardcoded hex colors or pixel values in styles
- Use `@/src/components` (correct: `@/components`)
- Use `opacity` on a parent View to tint a background (use absolute-fill child View)
- Use `ScrollView` + `.map()` for lists (use `FlashList`)
- Nest `FlatList`/`FlashList` inside `ScrollView`
- Batch multiple features in one session
- Delete or modify `babel.config.js`
