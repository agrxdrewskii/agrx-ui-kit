// src/theme/tokens/spacing.ts
// AGRX Spacing Tokens v7 — 4pt Grid with semantic aliases & sub-grid

export const spacing = {
  // ── Sub-grid (for tight UI: badges, indicators, inner padding) ──
  px:   1,      // Hairline / border compensation
  p0_5: 2,     // Sub-grid: tight inner padding (badges, status dots)

  // ── Numeric scale (4pt grid — 1,193+ usages, all preserved) ──
  p1:  4,
  p2:  8,
  p3:  12,
  p4:  16,
  p5:  20,
  p6:  24,
  p7:  28,
  p8:  32,
  p9:  36,
  p10: 40,
  p12: 48,
  p16: 64,

  // ── Semantic aliases (use these in NEW code for readability) ──
  chipPx:       8,     // Inline padding for chips/badges (= p2)
  chipPy:       4,     // Vertical padding for chips/badges (= p1)
  cardPadding:  16,    // Card internal padding (= p4)
  screenPx:     20,    // Screen horizontal margin (= p5) — responsive override in breakpoints
  sectionGap:   32,    // Vertical gap between major sections (= p8)
  componentGap: 12,    // Vertical gap between sibling components (= p3)
  inputPx:      14,    // Input internal horizontal padding
  inputPy:      12,    // Input internal vertical padding (= p3)
  buttonPx:     24,    // Button internal horizontal padding (= p6)
  buttonPy:     14,    // Button internal vertical padding
  listItemPy:   12,    // Vertical padding inside list rows (= p3)
} as const;
