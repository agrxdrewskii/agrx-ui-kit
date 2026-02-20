// src/theme/tokens/shape.ts
// AGRX Shape & Shadow Tokens v6

export const radii = {
  // iOS-aligned border radius scale (5 stops only)
  xs:    4,      // Badges, tags, tiny elements
  sm:    8,      // Chips, small pills, input fields
  md:    12,     // Buttons, inputs, standard cards
  lg:    16,     // Large cards, sections, modals
  xl:    24,     // Bottom sheets, large modals
  full:  9999,   // Pills, circles, FABs, toggles
} as const;

/** Elevation shadows — theme-agnostic structure, override shadowColor per theme */
export const shadows = {
  xs: {
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 2,
    elevation: 1,
  },
  sm: {
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.16,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.22,
    shadowRadius: 16,
    elevation: 8,
  },
  xl: {
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.30,
    shadowRadius: 24,
    elevation: 12,
  },
} as const;
