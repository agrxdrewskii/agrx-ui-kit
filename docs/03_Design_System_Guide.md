# AGRX Design System Guide (v5 — Treva Inspired)

**Version:** 5.0
**Date:** 2026-02-15
**Author:** Manus AI
**Inspiration:** SafeFound / Treva Finance (Behance), iOS Native Pro

---

## 1. Core Aesthetic: Refined Glassmorphism

This aesthetic blends the clean, data-centric principles of iOS Native Pro with the polished, vibrant, and layered style of the Treva Finance reference. It prioritizes visual hierarchy, modern finishes, and a premium feel through the use of gradients, glassmorphism, and generous spacing.

| Principle | Implementation |
| :--- | :--- |
| **Vibrant & Modern** | The UI is energetic and contemporary. The primary accent is a **Bright Azure** gradient, used for key interactive elements and CTAs. |
| **Depth via Glassmorphism** | Depth is achieved through layered, semi-transparent blurred surfaces (glassmorphism). Cards and navigation elements have a frosted glass effect, creating a sense of dimension and context. |
| **Clarity & Hierarchy** | Despite the visual richness, clarity is paramount. Generous spacing, a strong typographic scale, and intentional color usage ensure the UI is scannable and data is legible. |
| **Floating Navigation** | The primary navigation is a floating, pill-shaped tab bar at the bottom of the screen, detached from the edges. This creates a lighter, more modern feel. |

---

## 2. Design Tokens

These tokens are the atomic foundation of the UI, implemented in `src/theme/tokens/`.

### 2.1. Color Tokens

The palette is updated to be more vibrant and support the glassmorphism aesthetic.

```typescript
// src/theme/tokens/colors.ts

export const colors = {
  // ── Brand Accent (Bright Azure) ──────────────────────
  azure: "#06B2FE",
  azureDark: "#1473DF",

  // ── System Grays (Neutral, Cool) ─────────────────────
  // ... (grays remain largely the same, but with new glassmorphism tints)

  // ── Glassmorphism Surfaces ───────────────────────────
  // (These are RGBA values to be used for semi-transparent backgrounds)
  glassLight: "rgba(255, 255, 255, 0.1)",
  glassDark: "rgba(30, 30, 30, 0.25)",
  glassBorderLight: "rgba(255, 255, 255, 0.2)",
  glassBorderDark: "rgba(255, 255, 255, 0.1)",

  // ... (rest of the color palette)
} as const;
```

### 2.2. Spacing Tokens (4pt Grid)

Spacing follows a strict 4pt grid with sub-grid values for tight UI. Semantic aliases provide readable intent.

```typescript
// src/theme/tokens/spacing.ts

export const spacing = {
  // Sub-grid
  px:   1,      // Hairline / border compensation
  p0_5: 2,     // Sub-grid: tight inner padding

  // 4pt grid scale
  p1:  4,   p2:  8,   p3:  12,  p4:  16,
  p5:  20,  p6:  24,  p7:  28,  p8:  32,
  p9:  36,  p10: 40,  p12: 48,  p16: 64,

  // Semantic aliases (prefer in new code)
  screenPx:     20,   // Screen horizontal margin
  cardPadding:  16,   // Card internal padding
  sectionGap:   32,   // Gap between major sections
  componentGap: 12,   // Gap between sibling components
  listItemPy:   12,   // List row vertical padding
  chipPx: 8, chipPy: 4,
  inputPx: 14, inputPy: 12,
  buttonPx: 24, buttonPy: 14,
} as const;
```

#### Size Tokens

Standardized component dimensions (see `src/theme/tokens/sizes.ts`):

| Category | Tokens | Values |
|----------|--------|--------|
| Icons | `iconXs` / `iconSm` / `iconMd` / `iconLg` / `iconXl` | 12 / 16 / 20 / 24 / 32 |
| Avatars | `avatarXs` / `avatarSm` / `avatarMd` / `avatarLg` / `avatarXl` | 24 / 32 / 40 / 56 / 72 |
| Touch targets | `touchTargetSm` / `touchTarget` / `touchTargetLg` | 36 / 44 / 52 |
| Buttons | `buttonHeightSm` / `buttonHeight` / `buttonHeightLg` | 36 / 48 / 56 |

#### Breakpoints

| Name | Min width | Use case |
|------|-----------|----------|
| `compact` | 0 | Phones |
| `regular` | 768 | Tablets, split-view |
| `expanded` | 1024 | Desktop, large tablets landscape |

### 2.3. Typography Tokens

Font families: **Inter** (UI text, Greek + Latin, 5 weights) and **JetBrains Mono** (financial data, Greek + Latin, 3 weights).

### 2.4. Shape & Materials

Radii are increased for a softer, more modern look. Gradients are now a core part of the system.

```typescript
// src/theme/tokens/shape.ts

export const radii = {
  xs: 4,      // Badges, tags, tiny elements
  sm: 8,      // Chips, small pills, input fields
  md: 12,     // Buttons, inputs, standard cards
  lg: 16,     // Large cards, sections, modals
  xl: 24,     // Bottom sheets, large modals
  full: 9999, // Pills, circles, FABs, toggles
} as const;

export const gradients = {
  accent: [colors.azure, colors.azureDark],
  // ... other gradients
} as const;
```

---

## 3. Unistyles Theme Configuration

Assembling the new tokens into the three required themes.

```typescript
// src/theme/index.ts

// ... (imports)

const shared = { spacing, typography, fontFamily, radii, gradients };

const darkTheme = {
  ...shared,
  colors: {
    accent: colors.azure,
    accentGradient: gradients.accent,
    // ...
    surface: colors.glassDark,
    surfaceBorder: colors.glassBorderDark,
    // ...
  },
};

const lightTheme = {
  ...shared,
  colors: {
    accent: colors.azure,
    accentGradient: gradients.accent,
    // ...
    surface: colors.glassLight,
    surfaceBorder: colors.glassBorderLight,
    // ...
  },
};

// ... (Unistyles boilerplate)
```

---

## 4. Component Style Guide (Treva Inspired)

### 4.1. Navigation & Tab Bars
- **Floating Tab Bar:** A pill-shaped, floating tab bar at the bottom of the screen with a horizontal margin of ~20px. It uses a blurred, semi-transparent background (`surface`). Icons are 24x24, with the active icon having a circular filled background. No text labels.

### 4.2. Cards & Containers
- **Glass Cards:** The primary container style. They use a `surface` background color with a `surfaceBorder` and require `expo-blur` for the frosted glass effect. `borderRadius` is `lg` (16px).

### 4.3. Buttons
- **Prominent (CTA):** Filled with the `accentGradient`. Text is `accentButtonText`. `borderRadius` is `md` (12px). Height is 52px.
- **High-Contrast (User Pref):** Per user preference, we maintain simple, high-contrast buttons (white, black, gray) for secondary and tertiary actions, ensuring accessibility and clarity alongside the more expressive CTAs.

### 4.4. Controls
- **Input Fields:** Clean, simple, and integrated into `GlassCard` containers. They have a subtle background and a clear focus state with an `accent` border.

### 4.5. Charts
- **Line/Area Charts:** Use a clean line in `accent` color. The fill is a gradient from `accent` at a higher opacity (e.g., 30%) to `transparent`.
