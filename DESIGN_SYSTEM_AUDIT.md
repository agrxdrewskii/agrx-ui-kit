# Design System Audit Report

## Executive Summary

This audit identifies **hardcoded values** that should use design system tokens (spacing, sizes, colors, typography, radii).

**Total Issues Found:**
- Width hardcoded: 94+
- Height hardcoded: 105+
- FontSize hardcoded: 1
- Hex colors hardcoded: 6
- BorderRadius hardcoded: 8

---

## Available Design System Tokens

### Spacing (`src/theme/tokens/spacing.ts`)
```typescript
// Numeric scale
p1: 4, p2: 8, p3: 12, p4: 16, p5: 20, p6: 24, p7: 28, p8: 32, p9: 36, p10: 40, p12: 48, p16: 64

// Semantic aliases
cardPadding: 16, screenPx: 20, sectionGap: 32, componentGap: 12, inputPx: 14, inputPy: 12, buttonPx: 24, buttonPy: 14, listItemPy: 12
```

### Sizes (`src/theme/tokens/sizes.ts`)
```typescript
// Icons
iconXs: 12, iconSm: 16, iconMd: 20, iconLg: 24, iconXl: 32

// Avatars
avatarXs: 24, avatarSm: 32, avatarMd: 40, avatarLg: 56, avatarXl: 72

// Touch Targets
touchTarget: 44, touchTargetSm: 36, touchTargetLg: 52

// Controls
buttonHeight: 48, buttonHeightSm: 36, buttonHeightLg: 56, inputHeight: 48, chipHeight: 32, tabHeight: 44

// Indicators
statusDot: 6, badgeDot: 8, progressBar: 6
```

### Typography (`src/theme/tokens/typography.ts`)
- Text variants: display, hero, largeTitle, title1-3, headline, body, callout, subhead, footnote, caption1-2
- Weight modifiers: Medium, SemiBold, Bold

### Colors (`src/theme/index.ts`)
Three themes: dark, light, oled
- Accent colors: accent, accentSecondary, accentMuted, accentTint
- Semantic: gain, loss, warn
- Backgrounds: background, secondaryBackground, tertiaryBackground
- Labels: label, secondaryLabel, tertiaryLabel, quaternaryLabel

### Responsive (`src/theme/responsive.ts`)
```typescript
responsiveScreenPx: { compact: 20, regular: 32, expanded: 48 }
responsiveSectionGap: { compact: 32, regular: 40, expanded: 48 }
responsiveMaxWidth: { compact: undefined, regular: 600, expanded: 720 }
```

---

## Issue #1: Hardcoded Width Values

### Primitives (src/components/primitives/)

| File | Line | Current | Recommended Fix |
|------|------|---------|----------------|
| Switch.tsx | 77 | width: 48 | `sizes.touchTarget` |
| Switch.tsx | 88 | width: 22 | `sizes.iconLg` |
| Skeleton.tsx | 122 | width: 200 | Add to sizes: `skeletonWidth: 200` |
| Sheet.tsx | 169 | width: 36 | `sizes.touchTargetSm` |
| Slider.tsx | 119 | width: 20 | `sizes.iconSm` |
| RadioGroup.tsx | 151 | width: 22 | `sizes.iconMd` |
| RadioGroup.tsx | 163 | width: 12 | `sizes.iconXs` |
| NumericKeypad.tsx | 53 | width: 70 | Add: `keypadButton: 70` |
| GradientButton.tsx | 203 | width: 0 | OK (shadowOffset) |
| GradientButton.tsx | 414 | width: 20 | `sizes.iconMd` |
| GlassCard.tsx | 51,58,65 | width: 0 | OK (shadowOffset) |
| Checkbox.tsx | 57 | width: 22 | `sizes.iconMd` |
| Checkbox.tsx | 71 | width: 12 | `sizes.iconXs` |
| Stepper.tsx | 75 | width: 36 | `sizes.touchTargetSm` |
| Toast.tsx | 183 | width: 3 | OK (separator line) |

### Composites (src/components/composites/)

| File | Line | Current | Recommended Fix |
|------|------|---------|----------------|
| PortfolioValueSummary.tsx | 246 | width: 1 | OK (separator) |
| WorkingOrderIndicator.tsx | 107 | width: 18 | `sizes.iconSm + 2` |
| TransactionHistoryRow.tsx | 151,155 | width: 36 | `sizes.touchTargetSm` |
| TakeABreakModal.tsx | 172 | width: 64 | Add: `modalIcon: 64` |
| ShareSheet.tsx | 137 | width: 40 | `sizes.avatarMd` |
| ShareSheet.tsx | 153 | width: 36 | `sizes.touchTargetSm` |
| ShareCard.tsx | 105 | width: 48 | `sizes.touchTarget` |
| ShareCardCustomizer.tsx | 175 | width: 20 | `sizes.iconMd` |
| ShareButtons.tsx | 84 | width: 44 | `sizes.touchTarget` |
| RewardConfirmationLayout.tsx | 127 | width: 80 | Add: `rewardIcon: 80` |
| ReferralHistoryList.tsx | 161 | width: 36 | `sizes.touchTargetSm` |
| RewardConfirmation.tsx | 117 | width: 88 | Add: `rewardBadge: 88` |
| ReferralCodeDisplay.tsx | 189 | width: 48 | `sizes.avatarMd` |
| ReferralCodeDisplay.tsx | 242 | width: 1 | OK (separator) |
| QuantitySelector.tsx | 176 | width: 52 | `sizes.inputHeight + 4` |
| PriceLevelRow.tsx | 146,150,165 | 52,68,72 | Use spacing or specific tokens |
| PortfolioHealthIndicator.tsx | 200 | width: 1 | OK (separator) |
| PortfolioCard.tsx | 141 | width: 44 | `sizes.touchTarget` |
| OptionsChainRow.tsx | 227 | width: 64 | Add: `optionStrike: 64` |
| OptionsChain.tsx | 109 | width: 64 | Add: `optionStrike: 64` |
| NotificationPopup.tsx | 116 | width: 4 | OK (indicator bar) |
| NotificationItem.tsx | 177 | width: 44 | `sizes.touchTarget` |
| NotificationItem.tsx | 189 | width: 10 | `sizes.badgeDot + 2` |
| NotificationSettingsRow.tsx | 93,123 | 36,48 | `sizes.touchTargetSm` / `sizes.touchTarget` |
| ModuleListItem.tsx | 151,162 | 44,18 | `sizes.touchTarget` / `sizes.iconSm + 2` |
| LossLimitSetting.tsx | 211,218 | 44,20 | `sizes.touchTarget` / `sizes.iconMd` |
| MarketStateIndicator.tsx | 115,123,131 | 40,48,56 | `sizes.iconLg`/`sizes.iconXl`/`sizes.avatarMd` |
| LeaderboardRow.tsx | 113 | width: 44 | `sizes.touchTarget` |
| LeaderboardItem.tsx | 127 | width: 44 | `sizes.touchTarget` |
| InvestmentInputSheetLayout.tsx | 237,314,318 | 40,60,40 | Various icon/avatar sizes |
| FuturesTradeSheet.tsx | 310 | width: 40 | `sizes.avatarMd` |
| FinancialStatementTable.tsx | 212,217 | 140,100 | Table column widths (acceptable) |
| DemoPortfolioHeader.tsx | 149 | width: 1 | OK (separator) |
| CreateLeagueSheet.tsx | 207 | width: 36 | `sizes.touchTargetSm` |
| CompetitionCard.tsx | 196 | width: 3 | OK (border) |
| AssetWeightListItem.tsx | 79,104 | 90,70 | Table column widths (acceptable) |
| AllocationInput.tsx | 206 | width: 8 | `sizes.statusDot + 2` |
| AchievementBadge.tsx | 96 | width: 88 | Add: `achievementBadge: 88` |

### Layouts (src/components/layouts/)

| File | Line | Current | Recommended Fix |
|------|------|---------|----------------|
| HomeScreenLayout.tsx | 371 | width: 64 | Add: `heroIcon: 64` |
| TradeScreenLayout.tsx | 355,412 | 120,48 | Specific layout widths |
| TradingLadderLayout.tsx | 314 | width: 68 | Add: `ladderPrice: 68` |
| TemplateLibraryLayout.tsx | 197 | width: 24 | `sizes.iconLg` |
| StrategyBuilderLayout.tsx | 109 | width: 1 | OK (separator) |
| ReferralProgramScreenLayout.tsx | 179 | width: 36 | `sizes.touchTargetSm` |
| NotificationCenterLayout.tsx | 224 | width: 36 | `sizes.touchTargetSm` |
| OnboardingModuleLayout.tsx | 161,192 | 96,28 | Hero avatar / icon sizes |
| NotificationSettingsLayout.tsx | 167 | width: 36 | `sizes.touchTargetSm` |
| LeagueDetailLayout.tsx | 284 | width: 32 | `sizes.iconLg` |
| CopyTraderConfirmationLayout.tsx | 207,229 | 36,44 | `sizes.touchTargetSm` / `sizes.touchTarget` |
| AdvancedDesktopWorkspace.tsx | 136 | width: 380 | `sizes.panelWidth` |
| ShareSuccessModal.tsx | 118 | width: 72 | `sizes.avatarXl` |
| FloatingTabBar.tsx | 164 | width: 0 | OK (shadowOffset) |

### Charts

| File | Line | Current | Recommended Fix |
|------|------|---------|----------------|
| ChartLegend.tsx | 53 | width: 8 | `sizes.statusDot + 2` |
| IndicatorSelector.tsx | 223 | width: 24 | `sizes.iconLg` |
| IndicatorSelector.tsx | 233 | fontSize: 14 | `theme.typography.footnote.fontSize` |
| DonutChart.tsx | 173 | width: 8 | `sizes.statusDot + 2` |
| ChartTypeToggle.tsx | 103 | width: 36 | `sizes.touchTargetSm` |

### App Pages (app/**/*.tsx)

| File | Line | Current | Recommended Fix |
|------|------|---------|----------------|
| learn-module.tsx | 204,221 | width: 40 | `sizes.avatarMd` |
| gamification.tsx | 136,148 | width: 40 | `sizes.avatarMd` |
| more.tsx | 194 | width: 32 | `sizes.iconLg` |
| settings.tsx | 189 | height: 1 | OK (separator) |

---

## Issue #2: Hardcoded Height Values

### Primitives

| File | Line | Current | Recommended Fix |
|------|------|---------|----------------|
| Switch.tsx | 78 | height: 28 | `sizes.iconMd + 8` |
| Switch.tsx | 89 | height: 22 | `sizes.iconMd + 2` |
| Slider.tsx | 104 | height: 28 | `sizes.iconMd + 8` |
| Slider.tsx | 108,113 | height: 4 | `sizes.progressBar - 2` |
| Slider.tsx | 120 | height: 20 | `sizes.iconMd` |
| RadioGroup.tsx | 152 | height: 22 | `sizes.iconMd + 2` |
| RadioGroup.tsx | 164 | height: 12 | `sizes.iconXs` |
| NumericKeypad.tsx | 54 | height: 60 | Add: `keypadButtonHeight: 60` |
| SearchBar.tsx | 100 | height: 40 | `sizes.inputHeight - 8` |
| Input.tsx | 254 | height: 52 | `sizes.inputHeight + 4` |
| GradientButton.tsx | 203,223 | height: 0,1 | OK (shadowOffset) |
| GradientButton.tsx | 369,374 | height: 1.5,1 | OK (decorative lines) |
| GradientButton.tsx | 414 | height: 20 | `sizes.iconMd` |
| Divider.tsx | 31 | height: 1 | OK (separator) |
| GlassCard.tsx | 51,58,65 | height: 0,4,0 | OK (shadowOffset) |
| GlassCard.tsx | 152 | height: 0.5 | OK (hairline) |
| Checkbox.tsx | 58 | height: 22 | `sizes.iconMd + 2` |
| Checkbox.tsx | 72 | height: 12 | `sizes.iconXs` |
| Sheet.tsx | 170 | height: 4 | OK (handle) |
| FloatingTabBar.tsx | 303,312 | height: 0.5 | OK (border) |
| FloatingTabBar.tsx | 164 | height: 4 | OK (shadowOffset) |

### Composites

| File | Line | Current | Recommended Fix |
|------|------|---------|----------------|
| WorkingOrderIndicator.tsx | 108 | height: 18 | `sizes.iconSm + 2` |
| XPProgressBar.tsx | 102 | height: 8 | `sizes.progressBar + 2` |
| VolumeProfileBar.tsx | 62,68 | height: 6 | `sizes.progressBar` |
| TransactionHistoryRow.tsx | 152,156 | height: 36 | `sizes.touchTargetSm` |
| TakeABreakModal.tsx | 173 | height: 64 | Add: `modalIcon: 64` |
| StockScreenerForm.tsx | 306 | height: 40 | `sizes.inputHeight - 8` |
| ShareCardTemplate.tsx | 247 | height: 1 | OK (separator) |
| ShareCardTemplate.tsx | 306 | height: 36 | `sizes.touchTargetSm` |
| ShareSheet.tsx | 138 | height: 4 | OK (divider) |
| ShareSheet.tsx | 154 | height: 36 | `sizes.touchTargetSm` |
| ShareCardCustomizer.tsx | 176 | height: 20 | `sizes.iconMd` |
| ShareCard.tsx | 106 | height: 48 | `sizes.touchTarget + 4` |
| ShareButtons.tsx | 85 | height: 44 | `sizes.touchTarget` |
| SentimentIndicator.tsx | 77 | height: 8 | `sizes.progressBar + 2` |
| RewardConfirmationLayout.tsx | 128 | height: 80 | Add: `rewardIcon: 80` |
| ReferralHistoryList.tsx | 162 | height: 36 | `sizes.touchTargetSm` |
| RewardConfirmation.tsx | 118 | height: 88 | Add: `rewardBadge: 88` |
| ReferralCodeDisplay.tsx | 190,243 | 48,32 | `sizes.avatarMd` / `sizes.iconLg` |
| PortfolioHealthIndicator.tsx | 161,201 | 8,32 | `sizes.progressBar + 2` / `sizes.iconLg` |
| OrderEntryCell.tsx | 67 | height: 36 | `sizes.touchTargetSm` |
| NotificationSettingsRow.tsx | 94,124 | 36,28 | `sizes.touchTargetSm` / `sizes.iconMd + 8` |
| NotificationItem.tsx | 178,190 | 44,10 | `sizes.touchTarget` / `sizes.badgeDot + 2` |
| ModuleListItem.tsx | 152,163,187 | 44,18,4 | Various |
| MarketTicker.tsx | 27 | height: 40 | `sizes.inputHeight - 8` |
| LossLimitSetting.tsx | 212,219,226 | 28,20,6 | Various |
| MarketStateIndicator.tsx | 116,124,132 | 40,48,56 | Icon sizes |
| LeaderboardItem.tsx | 128 | height: 44 | `sizes.touchTarget` |
| InvestmentInputSheetLayout.tsx | 238 | height: 4 | OK (divider) |
| HorizontalPillSelector.tsx | 92 | height: 44 | `sizes.chipHeight + 12` |
| FuturesTradeSheet.tsx | 311 | height: 40 | `sizes.inputHeight - 8` |
| ExpirationPill.tsx | 113 | height: 44 | `sizes.chipHeight + 12` |
| DemoBanner.tsx | 59 | height: 40 | `sizes.inputHeight - 8` |
| CreateLeagueSheet.tsx | 208 | height: 4 | OK (divider) |
| ContractExpiryPicker.tsx | 110 | height: 44 | `sizes.chipHeight + 12` |
| ContractCard.tsx | 242 | height: 48 | `sizes.touchTarget + 4` |
| CompetitionCard.tsx | 197 | height: 3 | OK (border) |
| ChallengeCard.tsx | 154 | height: 6 | `sizes.progressBar` |
| AssetWeightListItem.tsx | 93 | height: 6 | `sizes.progressBar` |
| AnalystRatingMeter.tsx | 115 | height: 10 | `sizes.progressBar + 4` |
| AllocationInput.tsx | 195,207 | 1,8 | OK (separator) / `sizes.statusDot + 2` |

### Layouts

| File | Line | Current | Recommended Fix |
|------|------|---------|----------------|
| SingleFieldLayout.tsx | 157 | height: 4 | OK (divider) |
| ReferralProgramScreenLayout.tsx | 180 | height: 36 | `sizes.touchTargetSm` |
| NotificationCenterLayout.tsx | 225 | height: 36 | `sizes.touchTargetSm` |
| OnboardingModuleLayout.tsx | 162,193 | 96,28 | Hero / icon sizes |
| NotificationSettingsLayout.tsx | 168 | height: 36 | `sizes.touchTargetSm` |
| LearnAndEarnHubLayout.tsx | 175 | height: 6 | `sizes.progressBar` |
| CopyTraderConfirmationLayout.tsx | 208,230 | 4,44 | OK (divider) / `sizes.touchTarget` |
| ApiSettingsLayout.tsx | 193 | height: 6 | `sizes.progressBar` |
| TradingLadderLayout.tsx | 324 | borderRadius: 0 | OK (edge case) |

### Charts

| File | Line | Current | Recommended Fix |
|------|------|---------|----------------|
| ChartLegend.tsx | 54 | height: 8 | `sizes.statusDot + 2` |
| IndicatorSelector.tsx | 224 | height: 24 | `sizes.iconLg` |
| DonutChart.tsx | 174 | height: 8 | `sizes.statusDot + 2` |
| ChartTypeToggle.tsx | 103 | height: 36 | `sizes.touchTargetSm` |

### App Pages

| File | Line | Current | Recommended Fix |
|------|------|---------|----------------|
| learn-module.tsx | 205,224 | 40,3 | Avatar / divider |
| gamification.tsx | 137,149 | 40,40 | Avatar sizes |
| settings.tsx | 189 | height: 1 | OK (separator) |

---

## Issue #3: Hardcoded Colors

### Hex Colors in Code

| File | Line | Current | Should Use |
|------|------|---------|------------|
| portfolio.tsx | 192-196 | `#06B2FE`, `#8001FF`, `#FF9F0A`, `#30D158`, `#FF375F` | `theme.colors.accent`, `theme.colors.purple`, `theme.colors.orange`, `theme.colors.gain`, `theme.colors.loss` |

### Fix Required:
Add chart-specific colors to theme:
```typescript
// In src/theme/index.ts - chart colors already exist:
chart: {
  gain: colors.chartGainDark,
  loss: colors.chartLossDark,
  // Use these instead of hardcoded hex
}
```

---

## Issue #4: Font Size Not Using Typography Tokens

| File | Line | Current | Recommended Fix |
|------|------|---------|----------------|
| IndicatorSelector.tsx | 233 | fontSize: 14 | `theme.typography.footnote.fontSize` or variant `"footnote"` |

---

## Issue #5: Missing Size Tokens

Add these to `src/theme/tokens/sizes.ts`:

```typescript
// Suggested additions
keypadButton: 70,
keypadButtonHeight: 60,
modalIcon: 64,
rewardIcon: 80,
rewardBadge: 88,
achievementBadge: 88,
heroIcon: 64,
ladderPrice: 68,
optionStrike: 64,
skeletonWidth: 200,
```

---

## Priority Recommendations

### HIGH PRIORITY (affects consistency across app)
1. Fix `app/(tabs)/portfolio.tsx` hex colors → use theme colors
2. Add missing size tokens and update composite components
3. Fix `IndicatorSelector.tsx` fontSize → use typography tokens

### MEDIUM PRIORITY (commonly used components)
4. Update primitives (Switch, Checkbox, RadioGroup, Slider) to use size tokens
5. Update layout wrappers to use consistent spacing

### LOW PRIORITY (specific use cases)
6. Add specialized tokens for charts, modals, badges

---

## Responsive Patterns

### Current Usage (Only 2 components)
- `ScreenContainer.tsx` - uses `useResponsiveValue(responsiveScreenPx)`
- `ContentPadding.tsx` - uses `useResponsiveValue(responsiveScreenPx)`

### Recommended Pattern for New Components
```typescript
import { useResponsiveValue } from '@/hooks/useResponsiveValue';
import { responsiveScreenPx, responsiveSectionGap } from '@/theme/responsive';

function MyComponent() {
  const screenPx = useResponsiveValue(responsiveScreenPx);
  const sectionGap = useResponsiveValue(responsiveSectionGap);
  
  // Use in styles:
  // paddingHorizontal: screenPx
  // gap: sectionGap
}
```

---

## Summary by File Count

| Category | Files Affected |
|----------|---------------|
| Primitives | 15 |
| Composites | 40 |
| Layouts | 15 |
| Charts | 5 |
| App Pages | 4 |
| **Total** | **~79 files** |

