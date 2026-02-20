# Design System Rules (v6 — Production Grade)

These rules govern the visual, structural, and interactive integrity of the application.

---

## 1. Aesthetic

-   **Glassmorphism is the Standard.** Primary containers use `GlassCard`.
-   **Gradients are Permitted.** Use `accentPrimary` for primary CTAs.
-   **Floating Navigation.** The tab bar is a floating pill shape.
-   **No Hardcoded Values.** All colors, spacing, and radii must come from the `theme` object.

---

## 2. Hierarchy & Imports

-   **Build Order:** Primitives -> Composites -> Layouts -> Screens.
-   **Component Imports:** Inside `src/components/`, always use relative paths (`../primitives`).
-   **Route Imports:** Inside `app/`, always use absolute paths (`@/components/layouts`).
-   **Forbidden Path:** Never use `@/src/`.

---

## 3. Performance

-   **Memoize Components:** All components that receive props must be wrapped in `React.memo` and have a `displayName`.
-   **Stabilize Callbacks:** All functions passed as props must be wrapped in `useCallback`.
-   **Use FlashList:** All vertical lists of data must use `@shopify/flash-list`.

---

## 4. Accessibility

-   **Label Everything:** All interactive elements (`Pressable`, `Button`, `Toggle`, etc.) **must** have an `accessibilityLabel`.
-   **Define Roles:** All interactive elements **must** have an `accessibilityRole` (e.g., `button`, `switch`, `header`).
-   **Indicate State:** Use `accessibilityState` to indicate `disabled`, `checked`, or `selected` status.
