# Valid Theme Tokens (v7 — Elevated Glossy Design System)

**Use ONLY these tokens.** Any other value (e.g., `white`, `black`, `primary`, `border`, `surface`) is forbidden and will be caught by validation.

---

### `theme.colors` (63 tokens)

-   **Accent (azure — CTAs, nav, selection, branding):**
    `accent`, `accentSecondary`, `accentMuted`, `accentTint`, `accentTintStrong`

-   **Primary (cyan — FEEDBACK ONLY: focus rings, active toggles, progress bars):**
    `primary`, `primaryMuted`, `primaryTint`, `primaryTintStrong`, `primaryGlow`

-   **Gain (green — buy, success, positive P&L):**
    `gain`, `gainPressed`, `gainSoft`, `gainTint`, `gainMuted`

-   **Loss (red — sell, destructive, negative P&L):**
    `loss`, `lossPressed`, `lossSoft`, `lossTint`, `lossMuted`

-   **Warn (amber — warnings, caution):**
    `warn`, `warnPressed`, `warnSoft`, `warnTint`, `warnMuted`

-   **Orange:**
    `orange`, `orangePressed`, `orangeSoft`, `orangeTint`, `orangeMuted`

-   **Amber Bright:**
    `amberBright`, `amberBrightPressed`, `amberBrightSoft`, `amberBrightTint`, `amberBrightMuted`

-   **Lime:**
    `lime`, `limePressed`, `limeSoft`, `limeTint`, `limeMuted`

-   **Purple:**
    `purple`, `purplePressed`, `purpleSoft`, `purpleTint`, `purpleMuted`

-   **Pink:**
    `pink`, `pinkPressed`, `pinkSoft`, `pinkTint`, `pinkMuted`

-   **Backgrounds:**
    `background`, `secondaryBackground`, `tertiaryBackground`, `inputBackground`, `floatingBackground`

-   **Glassmorphism:**
    `cardSurface`, `heroSurface`, `navSurface`

-   **Borders:**
    `cardBorder`, `cardBorderAccent`, `inputBorder`, `focusBorder`

-   **Labels:**
    `label`, `secondaryLabel`, `tertiaryLabel`, `quaternaryLabel`

-   **Headings:**
    `headingPrimary`, `headingSecondary`, `headingAccent`

-   **Utility:**
    `separator`, `separatorBold`, `overlay`, `accentButtonText`, `gradientButtonText`

---

### Variant naming convention

Each color family follows a consistent variant pattern:

| Suffix | Purpose | Example |
|--------|---------|---------|
| *(base)* | Default/core color | `gain`, `warn`, `purple` |
| `*Pressed` | Pressed/active state | `gainPressed`, `warnPressed` |
| `*Soft` | Low-opacity background fill | `gainSoft`, `lossSoft` |
| `*Tint` | Subtle tint overlay (~14-20% opacity) | `gainTint`, `warnTint` |
| `*Muted` | Subdued/dimmed variant | `gainMuted`, `lossMuted` |

---

### `theme.button`

-   **Lighting:** `glossStops`, `edgeTopColor`, `edgeBtmColor`, `borderTop`, `borderLeft`, `borderRight`, `borderBtm`, `wrapperStart`, `wrapperMid`, `wrapperEnd`, `glowOpacity`
-   **Color variants:** `accent`, `gain`, `loss`, `warn` — each with `radialStops`, `hotspotStops`, `glowColor`
-   **Non-gradient:** `ghost` (`background`, `backgroundHover`, `border`, `borderHover`, `text`, `textPressed`), `soft` (same shape)

### `theme.card`

-   `blurIntensity`, `blurTint`, `shadowColor`, `innerHighlight`

### `theme.nav`

-   `indicatorBg`, `activeIcon`, `activeLabel`, `borderTop`, `borderSide`, `borderBottom`, `fabGradient`, `fabIcon`, `fabShadow`, `fabBorder`

### `theme.chart`

-   **Core:** `gain`, `loss`, `gainFill`, `lossFill`, `neutral`, `volumeOpacity`
-   **Wick:** `wickUp`, `wickDown`
-   **Volume:** `volumeUp`, `volumeDown`
-   **Grid:** `grid`, `crosshair`, `background`
-   **Indicators:** `indicators` (object with `blue`, `orange`, `purple`, `cyan`, `yellow`, `pink`, `lime`, `amberBright`)
-   **Colorblind-safe:** `gainCB`, `lossCB`, `gainFillCB`, `lossFillCB`

### `theme.screenBg`

-   `colors` (gradient array), `start`, `end`

### `theme.gradients`

-   `accentPrimary`, `accentSubtle`, `darkSurface`

---

### `theme.typography`

Used via `...theme.typography.headline` or `<Text variant="headline">`.

-   `largeTitle` | `title1` | `title2` | `title3`
-   `headline` | `body` | `callout` | `subhead`
-   `footnote` | `caption1` | `caption2`

Weight variants: append `Medium`, `SemiBold`, or `Bold` (e.g., `headlineSemiBold`, `bodyMedium`, `title3Bold`)

Display variants: `display1`, `display2`, `hero`

---

### `theme.spacing`

**Sub-grid:**
-   `px` (1) | `p0_5` (2)

**4pt grid scale:**
-   `p1` (4) | `p2` (8) | `p3` (12) | `p4` (16)
-   `p5` (20) | `p6` (24) | `p7` (28) | `p8` (32)
-   `p9` (36) | `p10` (40) | `p12` (48) | `p16` (64)

**Semantic aliases** (prefer these in new code):

| Token | Value | Use for |
|-------|-------|---------|
| `screenPx` | 20 | Screen horizontal padding |
| `cardPadding` | 16 | Card internal padding |
| `sectionGap` | 32 | Gap between major sections |
| `componentGap` | 12 | Gap between sibling components |
| `chipPx` / `chipPy` | 8 / 4 | Chip/badge padding |
| `inputPx` / `inputPy` | 14 / 12 | Input field padding |
| `buttonPx` / `buttonPy` | 24 / 14 | Button padding |
| `listItemPy` | 12 | List row vertical padding |

---

### `theme.sizes`

**Icons:**
-   `iconXs` (12) | `iconSm` (16) | `iconMd` (20) | `iconLg` (24) | `iconXl` (32)

**Avatars:**
-   `avatarXs` (24) | `avatarSm` (32) | `avatarMd` (40) | `avatarLg` (56) | `avatarXl` (72)

**Touch targets:**
-   `touchTargetSm` (36) | `touchTarget` (44) | `touchTargetLg` (52)

**Controls:**
-   `buttonHeightSm` (36) | `buttonHeight` (48) | `buttonHeightLg` (56)
-   `inputHeight` (48) | `chipHeight` (32) | `tabHeight` (44)

**Indicators:**
-   `statusDot` (6) | `badgeDot` (8) | `progressBar` (4)

**Sparklines:**
-   `sparklineHeight` (32) | `sparklineWidth` (56)

**Layout:**
-   `maxContentWidth` (600) | `sidebarWidth` (320) | `panelWidth` (380)

---

### `theme.radii`

-   `xs` (4) | `sm` (8) | `md` (12) | `lg` (16)
-   `xl` (24) | `full` (9999)

### `theme.shadows`

-   `xs`, `sm`, `md`, `lg`, `xl`

### `theme.fontFamily`

-   `regular`, `medium`, `semiBold`, `bold`, `mono`

### `theme.animations`

-   **Timing:** `timing.fast`, `timing.normal`, `timing.slow`
-   **Press:** `press.scale`, `press.opacity`
-   **Entering:** `entering.fade`, `entering.slideUp`

---

### Breakpoints (registered in Unistyles)

| Name | Min width | Use case |
|------|-----------|----------|
| `compact` | 0 | Phones |
| `regular` | 768 | Tablets, split-view |
| `expanded` | 1024 | Desktop, large tablets landscape |

Use in stylesheets via `rt.breakpoint`:
```tsx
const styles = StyleSheet.create((theme, rt) => ({
  container: {
    paddingHorizontal: rt.breakpoint === 'compact'
      ? theme.spacing.screenPx
      : theme.spacing.p8,
  },
}));
```
