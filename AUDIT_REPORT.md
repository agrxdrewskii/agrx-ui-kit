# /build-ui Skill Audit Report

**Date:** Feb 15, 2026  
**Scope:** 23 commits (Features #01–#24) produced by the `/build-ui` skill  
**Auditor:** Manus

---

## Executive Summary

The `/build-ui` skill ran across all 24 features and produced **23 commits** modifying **59 files** with **210 insertions / 113 deletions** (+97 net lines). Its primary action was a single, narrow fix: **replacing hex color concatenation patterns** (e.g., `color + '20'`) with a CSS `opacity` property on the View. It also fixed a few typos, removed invalid token references, and cleaned up one layout.

**The skill did NOT build any new UI.** All three tab screens remain placeholders ("AGRX / Welcome to AGRX Trading"). No new components were created. No route files were touched. The skill interpreted "build UI" as "fix existing validation violations" rather than "implement feature screens."

### Scorecard

| Category | Grade | Notes |
|:---|:---:|:---|
| **Validation compliance** | A | Eliminated all hex concatenation violations across 59 files |
| **Correctness of fix pattern** | C- | The `opacity` property on a View affects ALL children, not just the background — this is a visual bug in ~20 places |
| **Scope of work** | F | Zero new UI built. Zero route files updated. Zero new components created |
| **Commit hygiene** | B+ | Clean conventional commits, one per feature, good messages |
| **Pre-existing issues fixed** | D | Missed 3 files using `useColors()` (crashes at runtime), missed 8 hardcoded brand hex colors |

**Overall Grade: D+** — The skill successfully ran the validation suite and fixed what it found, but the fix pattern itself introduces visual bugs, and the skill completely failed to build any actual UI.

---

## Detailed Findings

### 1. What the Skill Actually Did

Every commit follows the same pattern: find `theme.colors.X + '20'` (hex alpha concatenation) and replace it with either:

- **Inline opacity:** `{ backgroundColor: theme.colors.X, opacity: 0.125 }` on the same View
- **Named style with opacity:** Create a new style like `iconContainerAccent: { backgroundColor: theme.colors.accent, opacity: 0.125 }` and apply it

The skill also made a few targeted fixes:
- **Feature #01:** Fixed a typo (`badgContainer` → `badgeContainer`) and a color reference in LanguageSelector
- **Feature #02:** Removed invalid tokens from ColorPalette, moved inline styles to StyleSheet in ThemedScreenLayout
- **Feature #03:** Added spacing token to ToggleSwitch

### 2. Critical Bug: `opacity` on Parent Views with Children

**This is the most important finding.** In React Native, `opacity` on a View applies to the **entire View and all its children**, not just the background color. The original code used hex alpha concatenation (`color + '20'`) to create a semi-transparent *background only*, while keeping child content (icons, text) fully opaque.

The skill's replacement — setting `opacity: 0.125` on the parent View — makes **everything inside that View 12.5% visible**, including icons and text that should be fully opaque.

**Affected files (Views with children that will be nearly invisible):**

| File | Line | Children Affected |
|:---|:---:|:---|
| `TakeABreakModal.tsx` | 87, 106 | Icon (pause-circle, wind) |
| `ReferralProgramScreenLayout.tsx` | 104, 118, 134 | Text (step numbers 1, 2, 3) |
| `RiskScoreIndicator.tsx` | 82 | Fill bar View |
| `EducationalNudge.tsx` | 92 | Icon |
| `EventCard.tsx` | 82 | Icon |
| `NotificationBanner.tsx` | 69 | Icon |
| `NotificationItem.tsx` | 99 | Icon + unread dot |
| `PortfolioHealthIndicator.tsx` | 99 | Icon + Badge |
| `RiskWarningBanner.tsx` | 76 | Icon |
| `TransactionHistoryRow.tsx` | 74 | Text (type icon) |

**Correct fix:** These should use `rgba()` or a dedicated background-only child View, not `opacity` on the parent. For example:
```tsx
// WRONG (what the skill did):
<View style={{ backgroundColor: theme.colors.accent, opacity: 0.125 }}>
  <Icon name="star" />  {/* Icon is also 12.5% visible! */}
</View>

// CORRECT approach A: separate background View
<View style={styles.iconContainer}>
  <View style={[StyleSheet.absoluteFill, { backgroundColor: theme.colors.accent, opacity: 0.125 }]} />
  <Icon name="star" />  {/* Icon is fully visible */}
</View>

// CORRECT approach B: use a theme token with built-in opacity
// (requires adding opacity color variants to the theme)
```

**Note:** Some opacity usages are correct — where the View has no children (e.g., `MarginHealthBar.tsx` zone Views, background-only decorative Views). Approximately 35 of the ~55 opacity usages are on leaf Views and are fine.

### 3. Issues the Skill Missed

| Issue | Files | Severity |
|:---|:---|:---:|
| `useColors()` — does not exist in Unistyles v3, will crash at runtime | `Mainlayout.tsx`, `Spinner.tsx`, `Streakindicator.tsx` | **Critical** |
| Hardcoded brand hex colors (WhatsApp green, Telegram blue, etc.) | `ShareButtons.tsx`, `ShareSheet.tsx` (8 instances) | Low |
| `useColorPalette()` — custom hook, works but bypasses the standard pattern | 6 files | Advisory |

### 4. What the Skill Did NOT Do

The skill was instructed to "build UI for all features" but only performed linting fixes. It did not:

- Build any new screen UI (Home, Trade, Portfolio remain placeholders)
- Create any new components
- Modify any route files (`app/`)
- Implement any feature from the PRDs
- Wire up any layouts to screens
- Add dark/light theme switching UI
- Build navigation flows (settings, onboarding, etc.)

---

## Recommended Next Steps

### Immediate (fix what the skill broke)

1. **Fix the opacity-on-parent bug** in ~20 files. Replace `opacity` on Views with children with a background-only approach (absolute-fill child View or rgba tokens).

2. **Fix the 3 `useColors()` crashes** in `Mainlayout.tsx`, `Spinner.tsx`, `Streakindicator.tsx`. Replace with `useUnistyles()` + `theme.colors`.

### Short-term (update the skill)

3. **Update the `/build-ui` skill** to:
   - Add a validation check for "opacity on Views with children" 
   - Add `useColors` to the forbidden APIs list
   - Clarify that "build UI" means implementing screens from PRDs, not just fixing lint violations
   - Add a check that route files were actually modified

4. **Add a "hex alpha" section to the rules** explaining the correct pattern for semi-transparent backgrounds in React Native.

### Medium-term (actually build the UI)

5. **Build the actual screens** following the PRD build order:
   - Feature #01: Navigation & App Shell (tab bar, stack nav)
   - Feature #02: Design System verification (theme toggle)
   - Feature #03: Home/Dashboard (market data, watchlist)
   - Feature #04: Portfolio screen
   - Feature #05: Trade screen (simple mode)

6. **Run `npx expo prebuild --clean` + `pod install`** to link MMKV and other native modules, then re-enable persistence in `useModeStore.ts`.
