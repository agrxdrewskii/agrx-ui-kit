# AGRX Component Catalog

> Auto-generated reference of all UI components. Check here before building to avoid duplicates.

---

## Tier 0: Primitives

### Animation
- **File:** `src/components/primitives/Animation.tsx`
- **Export:** `export const Animation = memo(function Animation(...))`
- **Props:** `AnimationProps` — type, trigger, onComplete, children
- **Memo:** Yes
- **DisplayName:** Yes

### Avatar
- **File:** `src/components/primitives/Avatar.tsx`
- **Export:** `export const Avatar = memo(AvatarComponent)`
- **Props:** `AvatarProps` — style, size, source
- **Memo:** Yes
- **DisplayName:** Yes

### Badge
- **File:** `src/components/primitives/Badge.tsx`
- **Export:** `export const Badge = memo(BadgeComponent)`
- **Props:** `BadgeProps` — children, variant, style
- **Memo:** Yes
- **DisplayName:** Yes

### Button
- **File:** `src/components/primitives/Button.tsx`
- **Export:** `export const Button = memo(GradientButtonComponent)`
- **Props:** `ButtonProps` — children, variant, colorScheme, size, onPress, disabled, loading, fullWidth, leftIcon, rightIcon, style
- **Memo:** Yes
- **DisplayName:** Yes

### Candlestickchart
- **File:** `src/components/primitives/Candlestickchart.tsx`
- **Export:** `export function Candlestickchart(...)`
- **Props:** `CandlestickchartProps` — children, style, data
- **Memo:** No
- **DisplayName:** No

### Card
- **File:** `src/components/primitives/Card.tsx`
- **Export:** `export const Card = memo(CardComponent)`
- **Props:** `CardProps` — children, style
- **Memo:** Yes
- **DisplayName:** Yes

### Checkbox
- **File:** `src/components/primitives/Checkbox.tsx`
- **Export:** `export const Checkbox = memo(CheckboxComponent)`
- **Props:** `CheckboxProps` — checked, onCheckedChange, disabled, label, style
- **Memo:** Yes
- **DisplayName:** Yes

### ColorPalette
- **File:** `src/components/primitives/ColorPalette.tsx`
- **Export:** `export function useColorPalette()`
- **Props:** N/A (hook, not a component)
- **Memo:** N/A
- **DisplayName:** N/A

### Divider
- **File:** `src/components/primitives/Divider.tsx`
- **Export:** `export const Divider = memo(DividerComponent)`
- **Props:** `DividerProps` — style, inset
- **Memo:** Yes
- **DisplayName:** Yes

### Errormessage
- **File:** `src/components/primitives/Errormessage.tsx`
- **Export:** `export const Errormessage = memo(ErrormessageComponent)`
- **Props:** `ErrormessageProps` — children, style
- **Memo:** Yes
- **DisplayName:** Yes

### Flatlist
- **File:** `src/components/primitives/Flatlist.tsx`
- **Export:** `export const Flatlist = memo(FlatlistComponent)`
- **Props:** `FlatlistProps` — children, style, data, renderItem
- **Memo:** Yes
- **DisplayName:** Yes

### GlassCard
- **File:** `src/components/primitives/GlassCard.tsx`
- **Export:** `export const GlassCard = memo(GlassCardComponent)`
- **Props:** `GlassCardProps` — children, variant, style, noPadding
- **Memo:** Yes
- **DisplayName:** Yes

### GradientButton
- **File:** `src/components/primitives/GradientButton.tsx`
- **Export:** `export const GradientButton = memo(GradientButtonComponent)`
- **Props:** `GradientButtonProps` — children, onPress, colorScheme, variant, size, disabled, loading, fullWidth, leftIcon, rightIcon, style
- **Memo:** Yes
- **DisplayName:** Yes

### Icon
- **File:** `src/components/primitives/Icon.tsx`
- **Export:** `export const Icon = memo(IconComponent)`
- **Props:** `IconProps` — name, size, style, color
- **Memo:** Yes
- **DisplayName:** Yes

### IconButton
- **File:** `src/components/primitives/IconButton.tsx`
- **Export:** `export const IconButton = memo(IconButtonComponent)`
- **Props:** `IconButtonProps` — name, onPress, size, color, disabled, variant, accessibilityLabel, style
- **Memo:** Yes
- **DisplayName:** Yes

### Input
- **File:** `src/components/primitives/Input.tsx`
- **Export:** `export const Input = memo(InputComponent)`
- **Props:** `InputProps` — value, onChangeText, placeholder, label, helperText, style, keyboardType, secureTextEntry, autoCapitalize, autoFocus, editable, error, onSubmitEditing, leftIcon, rightIcon
- **Memo:** Yes
- **DisplayName:** Yes

### Linegraph
- **File:** `src/components/primitives/Linegraph.tsx`
- **Export:** `export function Linegraph(...)`
- **Props:** `LinegraphProps` — children, style
- **Memo:** No
- **DisplayName:** No

### Listitem
- **File:** `src/components/primitives/Listitem.tsx`
- **Export:** `export function Listitem(...)`
- **Props:** `ListitemProps` — children, style, data, renderItem, item
- **Memo:** No
- **DisplayName:** No

### Mainlayout
- **File:** `src/components/primitives/Mainlayout.tsx`
- **Export:** `export function Mainlayout(...)`
- **Props:** `MainlayoutProps` — children, style
- **Memo:** No
- **DisplayName:** No

### MarginHealthBar
- **File:** `src/components/primitives/MarginHealthBar.tsx`
- **Export:** `export const MarginHealthBar = memo(MarginHealthBarComponent)`
- **Props:** `MarginHealthBarProps` — health, height, style
- **Memo:** Yes
- **DisplayName:** Yes

### Numerickeypad
- **File:** `src/components/primitives/Numerickeypad.tsx`
- **Export:** `export const Numerickeypad = memo(NumerickeypadComponent)`
- **Props:** `NumerickeypadProps` — children, style, onKeyPress
- **Memo:** Yes
- **DisplayName:** Yes

### Pill
- **File:** `src/components/primitives/Pill.tsx`
- **Export:** `export const Pill = memo(PillComponent)`
- **Props:** `PillProps` — label, active, selected, color, onPress
- **Memo:** Yes
- **DisplayName:** Yes

### PriceTicker
- **File:** `src/components/primitives/PriceTicker.tsx`
- **Export:** `export const PriceTicker = memo(PriceTickerComponent)`
- **Props:** `PriceTickerProps` — symbol, name, price, change, changePercent, variant
- **Memo:** Yes
- **DisplayName:** Yes

### ProgressBar
- **File:** `src/components/primitives/ProgressBar.tsx`
- **Export:** `export const ProgressBar = memo(ProgressBarComponent)`
- **Props:** `ProgressBarProps` — progress, height, width, color, backgroundColor, accessibilityLabel
- **Memo:** Yes
- **DisplayName:** Yes

### Qrcode
- **File:** `src/components/primitives/Qrcode.tsx`
- **Export:** `export function Qrcode(...)`
- **Props:** `QrcodeProps` — children, style, value, size
- **Memo:** No
- **DisplayName:** No

### ScreenBackground
- **File:** `src/components/primitives/ScreenBackground.tsx`
- **Export:** `export const ScreenBackground = memo(ScreenBackgroundComponent)`
- **Props:** `ScreenBackgroundProps` — enabled
- **Memo:** Yes
- **DisplayName:** Yes

### SectionHeader
- **File:** `src/components/primitives/SectionHeader.tsx`
- **Export:** `export const SectionHeader = memo(SectionHeaderComponent)`
- **Props:** `SectionHeaderProps` — title, subtitle, actionLabel, onAction, style
- **Memo:** Yes
- **DisplayName:** Yes

### Slider
- **File:** `src/components/primitives/Slider.tsx`
- **Export:** `export const Slider = memo(SliderComponent)`
- **Props:** `SliderProps` — value, min, max, onValueChange, label
- **Memo:** Yes
- **DisplayName:** Yes

### Spinner
- **File:** `src/components/primitives/Spinner.tsx`
- **Export:** `export const Spinner = memo(SpinnerComponent)`
- **Props:** `SpinnerProps` — children, style, size
- **Memo:** Yes
- **DisplayName:** Yes

### Stepper
- **File:** `src/components/primitives/Stepper.tsx`
- **Export:** `export const Stepper = memo(StepperComponent)`
- **Props:** `StepperProps` — children, style, value, max, step, onValueChange
- **Memo:** Yes
- **DisplayName:** Yes

### Streakindicator
- **File:** `src/components/primitives/Streakindicator.tsx`
- **Export:** `export function Streakindicator(...)`
- **Props:** `StreakindicatorProps` — children, style, direction, value
- **Memo:** No
- **DisplayName:** No

### Swipablerow
- **File:** `src/components/primitives/Swipablerow.tsx`
- **Export:** `export const Swipablerow = memo(SwipablerowComponent)`
- **Props:** `SwipablerowProps` — children, style, data, renderItem
- **Memo:** Yes
- **DisplayName:** Yes

### Swipeable
- **File:** `src/components/primitives/Swipeable.tsx`
- **Export:** `export function Swipeable(...)`
- **Props:** `SwipeableProps` — children, style, onSwipeLeft, onSwipeRight
- **Memo:** No
- **DisplayName:** No

### Switch
- **File:** `src/components/primitives/Switch.tsx`
- **Export:** `export const Switch = memo(SwitchComponent)`
- **Props:** `SwitchProps` — value, onValueChange, disabled, accessibilityLabel, style
- **Memo:** Yes
- **DisplayName:** Yes

### Tab
- **File:** `src/components/primitives/Tab.tsx`
- **Export:** `export const Tab = memo(TabComponent)`
- **Props:** `TabProps` — children, style, onPress, active
- **Memo:** Yes
- **DisplayName:** Yes

### Table
- **File:** `src/components/primitives/Table.tsx`
- **Export:** `export const Table = memo(TableComponent)`
- **Props:** `TableProps` — children, style, onPress
- **Memo:** Yes
- **DisplayName:** Yes

### Tablecell
- **File:** `src/components/primitives/Tablecell.tsx`
- **Export:** `export const Tablecell = memo(TablecellComponent)`
- **Props:** `TablecellProps` — children, style, onPress
- **Memo:** Yes
- **DisplayName:** Yes

### Tablerow
- **File:** `src/components/primitives/Tablerow.tsx`
- **Export:** `export const Tablerow = memo(TablerowComponent)`
- **Props:** `TablerowProps` — children, style, onPress
- **Memo:** Yes
- **DisplayName:** Yes

### Tabs
- **File:** `src/components/primitives/Tabs.tsx`
- **Export:** `export function Tabs(...)`
- **Props:** `TabsProps` (internal) — tabs, activeTab, onTabChange
- **Memo:** No
- **DisplayName:** No

### Text
- **File:** `src/components/primitives/Text.tsx`
- **Export:** `export const ThemedText = memo(ThemedTextComponent)` / `export { ThemedText as Text }`
- **Props:** `TextProps` — children, style, variant, numberOfLines
- **Memo:** Yes
- **DisplayName:** Yes

### Toggle
- **File:** `src/components/primitives/Toggle.tsx`
- **Export:** `export const Toggle = memo(ToggleComponent)`
- **Props:** `ToggleProps` — children, style, onPress, active
- **Memo:** Yes
- **DisplayName:** Yes

### ToggleSwitch
- **File:** `src/components/primitives/ToggleSwitch.tsx`
- **Export:** `export const ToggleSwitch = memo(ToggleSwitchComponent)`
- **Props:** `ToggleSwitchProps` — value, onValueChange, style, disabled, label
- **Memo:** Yes
- **DisplayName:** Yes

### Tooltip
- **File:** `src/components/primitives/Tooltip.tsx`
- **Export:** `export const Tooltip = memo(TooltipComponent)`
- **Props:** `TooltipProps` — children, style, content
- **Memo:** Yes
- **DisplayName:** Yes

### Watermark
- **File:** `src/components/primitives/Watermark.tsx`
- **Export:** `export const Watermark = memo(WatermarkComponent)`
- **Props:** `WatermarkProps` — children, style
- **Memo:** Yes
- **DisplayName:** Yes

---

## Tier 1: Composites

### AchievementBadge
- **File:** `src/components/composites/AchievementBadge.tsx`
- **Export:** `export const AchievementBadge = memo(AchievementBadgeComponent)`
- **Props:** `AchievementBadgeProps` — achievement, onPress, style
- **Memo:** Yes
- **DisplayName:** Yes

### AchievementCard
- **File:** `src/components/composites/AchievementCard.tsx`
- **Export:** `export const AchievementCard = memo(AchievementCardComponent)`
- **Props:** `AchievementcardProps` — children, style, item
- **Memo:** Yes
- **DisplayName:** Yes

### AdvancedTradingView
- **File:** `src/components/composites/AdvancedTradingView.tsx`
- **Export:** `export const AdvancedTradingView = memo(AdvancedTradingViewComponent)`
- **Props:** `AdvancedTradingViewProps` — symbol, name, price, change, changePercent, onOrderPlace, type, side, quantity, price, duration
- **Memo:** Yes
- **DisplayName:** Yes

### AllocationInput
- **File:** `src/components/composites/AllocationInput.tsx`
- **Export:** `export default memo(AllocationInputComponent)` / `export { AllocationInputComponent as AllocationInput }`
- **Props:** `AllocationInputProps` — allocation, stopLoss, maxAllocation, onAllocationChange, onStopLossChange
- **Memo:** Yes
- **DisplayName:** Yes

### AnalystRatingMeter
- **File:** `src/components/composites/AnalystRatingMeter.tsx`
- **Export:** `export const AnalystRatingMeter = memo(AnalystRatingMeterComponent)`
- **Props:** `AnalystRatingMeterProps` — rating, symbol, style
- **Memo:** Yes
- **DisplayName:** Yes

### ApiDocsPreview
- **File:** `src/components/composites/ApiDocsPreview.tsx`
- **Export:** `export const ApiDocsPreview = memo(ApiDocsPreviewComponent)`
- **Props:** `ApiDocsPreviewProps` — endpoints, style
- **Memo:** Yes
- **DisplayName:** Yes

### ApiKeyList
- **File:** `src/components/composites/ApiKeyList.tsx`
- **Export:** `export const ApiKeyList = memo(ApiKeyListComponent)`
- **Props:** `ApiKeyListProps` — keys, onRevoke, onGenerate, style
- **Memo:** Yes
- **DisplayName:** Yes

### ApiKeyRow
- **File:** `src/components/composites/ApiKeyRow.tsx`
- **Export:** `export const ApiKeyRow = memo(ApiKeyRowComponent)`
- **Props:** `ApiKeyRowProps` — apiKey, onRevoke, style
- **Memo:** Yes
- **DisplayName:** Yes

### AssetDetails
- **File:** `src/components/composites/AssetDetails.tsx`
- **Export:** `export const AssetDetails = memo(AssetDetailsComponent)`
- **Props:** `AssetDetailsProps` — metrics
- **Memo:** Yes
- **DisplayName:** Yes

### AssetWeightListItem
- **File:** `src/components/composites/AssetWeightListItem.tsx`
- **Export:** `export const AssetWeightListItem = memo(AssetWeightListItemComponent)`
- **Props:** `AssetWeightListItemProps` — asset, onPress
- **Memo:** Yes
- **DisplayName:** Yes

### BacktestResultDisplay
- **File:** `src/components/composites/BacktestResultDisplay.tsx`
- **Export:** `export const BacktestResultDisplay = memo(BacktestResultDisplayComponent)`
- **Props:** `BacktestResultDisplayProps` — result, style
- **Memo:** Yes
- **DisplayName:** Yes

### CelebrationEffect
- **File:** `src/components/composites/CelebrationEffect.tsx`
- **Export:** `export const CelebrationEffect = memo(CelebrationEffectComponent)`
- **Props:** `CelebrationEffectProps` — trigger, onAnimationStart, onAnimationEnd
- **Memo:** Yes
- **DisplayName:** Yes

### ChallengeCard
- **File:** `src/components/composites/ChallengeCard.tsx`
- **Export:** `export const ChallengeCard = memo(ChallengeCardComponent)`
- **Props:** `ChallengeCardProps` — challenge, onClaim, style
- **Memo:** Yes
- **DisplayName:** Yes

### Comment
- **File:** `src/components/composites/Comment.tsx`
- **Export:** `export const Comment = memo(CommentComponent)`
- **Props:** `CommentProps` — comment, onLike, style
- **Memo:** Yes
- **DisplayName:** Yes

### CompetitionCard
- **File:** `src/components/composites/CompetitionCard.tsx`
- **Export:** `export const CompetitionCard = memo(CompetitionCardComponent)`
- **Props:** `CompetitionCardProps` — competition, onPress, onJoin, style
- **Memo:** Yes
- **DisplayName:** Yes

### CompetitionLeaderboard
- **File:** `src/components/composites/CompetitionLeaderboard.tsx`
- **Export:** `export const CompetitionLeaderboard = memo(CompetitionLeaderboardComponent)`
- **Props:** `CompetitionLeaderboardProps` — entries, title
- **Memo:** Yes
- **DisplayName:** Yes

### CompetitionList
- **File:** `src/components/composites/CompetitionList.tsx`
- **Export:** `export const CompetitionList = memo(CompetitionListComponent)`
- **Props:** `CompetitionlistProps` — children, style, data, renderItem
- **Memo:** Yes
- **DisplayName:** Yes

### ConfirmationDialog
- **File:** `src/components/composites/ConfirmationDialog.tsx`
- **Export:** `export const ConfirmationDialog = memo(ConfirmationDialogComponent)`
- **Props:** `ConfirmationDialogProps` — title, message, confirmText, cancelText, onConfirm, onCancel, variant
- **Memo:** Yes
- **DisplayName:** Yes

### ContractCard
- **File:** `src/components/composites/ContractCard.tsx`
- **Export:** `export const ContractCard = memo(ContractCardComponent)`
- **Props:** `ContractCardProps` — contract, onBuy, onSell
- **Memo:** Yes
- **DisplayName:** Yes

### ContractExpiryPicker
- **File:** `src/components/composites/ContractExpiryPicker.tsx`
- **Export:** `export const ContractExpiryPicker = memo(ContractExpiryPickerComponent)`
- **Props:** `ContractExpiryPickerProps` — contracts, selectedId, onSelect
- **Memo:** Yes
- **DisplayName:** Yes

### CopiedPositionItem
- **File:** `src/components/composites/CopiedPositionItem.tsx`
- **Export:** `export default memo(CopiedPositionItemComponent)` / `export { CopiedPositionItemComponent as CopiedPositionItem }`
- **Props:** `CopiedPositionItemProps` — position, onStopCopying, onPress
- **Memo:** Yes
- **DisplayName:** Yes

### CountdownTimer
- **File:** `src/components/composites/CountdownTimer.tsx`
- **Export:** `export const CountdownTimer = memo(CountdownTimerComponent)`
- **Props:** `CountdownTimerProps` — targetDate, label, compact, style
- **Memo:** Yes
- **DisplayName:** Yes

### CreateLeagueSheet
- **File:** `src/components/composites/CreateLeagueSheet.tsx`
- **Export:** `export const CreateLeagueSheet = memo(CreateLeagueSheetComponent)`
- **Props:** `CreateLeagueSheetProps` — visible, onClose, onCreate, style
- **Memo:** Yes
- **DisplayName:** Yes

### CustomizationPanel
- **File:** `src/components/composites/CustomizationPanel.tsx`
- **Export:** `export const CustomizationPanel = memo(CustomizationPanelComponent)`
- **Props:** `CustomizationPanelProps` (internal) — N/A
- **Memo:** Yes
- **DisplayName:** Yes

### DailyChallengeCard
- **File:** `src/components/composites/DailyChallengeCard.tsx`
- **Export:** `export const DailyChallengeCard = memo(DailyChallengeCardComponent)`
- **Props:** `DailychallengecardProps` — children, style, item
- **Memo:** Yes
- **DisplayName:** Yes

### DemoBanner
- **File:** `src/components/composites/DemoBanner.tsx`
- **Export:** `export const DemoBanner = memo(DemoBannerComponent)`
- **Props:** `DemoBannerProps` — onGoLive
- **Memo:** Yes
- **DisplayName:** Yes

### DemoCompetitionCard
- **File:** `src/components/composites/DemoCompetitionCard.tsx`
- **Export:** `export const DemoCompetitionCard = memo(DemoCompetitionCardComponent)`
- **Props:** `DemoCompetitionCardProps` — competition, onJoin
- **Memo:** Yes
- **DisplayName:** Yes

### DemoModeBanner
- **File:** `src/components/composites/DemoModeBanner.tsx`
- **Export:** `export const DemoModeBanner = memo(DemoModeBannerComponent)`
- **Props:** `DemomodebannerProps` — children, style
- **Memo:** Yes
- **DisplayName:** Yes

### DemoPortfolioHeader
- **File:** `src/components/composites/DemoPortfolioHeader.tsx`
- **Export:** `export const DemoPortfolioHeader = memo(DemoPortfolioHeaderComponent)`
- **Props:** `DemoPortfolioHeaderProps` — balance, dailyPnl, totalPnl, onReset, isResetting
- **Memo:** Yes
- **DisplayName:** Yes

### DividendCard
- **File:** `src/components/composites/DividendCard.tsx`
- **Export:** `export const DividendCard = memo(DividendCardComponent)`
- **Props:** `DividendCardProps` — latestDividend, totalDividends
- **Memo:** Yes
- **DisplayName:** Yes

### DurationPicker
- **File:** `src/components/composites/DurationPicker.tsx`
- **Export:** `export const DurationPicker = memo(DurationPickerComponent)`
- **Props:** `DurationPickerProps` — selected, onSelect, style
- **Memo:** Yes
- **DisplayName:** Yes

### EconomicCalendarView
- **File:** `src/components/composites/EconomicCalendarView.tsx`
- **Export:** `export const EconomicCalendarView = memo(EconomicCalendarViewComponent)`
- **Props:** `EconomicCalendarViewProps` — countryFilter, impactFilter, onCountryChange, onImpactChange, style
- **Memo:** Yes
- **DisplayName:** Yes

### EducationalNudge
- **File:** `src/components/composites/EducationalNudge.tsx`
- **Export:** `export const EducationalNudge = memo(EducationalNudgeComponent)`
- **Props:** `EducationalNudgeProps` — nudge, onDismiss, onLearnMore, style
- **Memo:** Yes
- **DisplayName:** Yes

### EventCalendarView
- **File:** `src/components/composites/EventCalendarView.tsx`
- **Export:** `export const EventCalendarView = memo(EventCalendarViewComponent)`
- **Props:** `EventCalendarViewProps` — events, onEventPress, style
- **Memo:** Yes
- **DisplayName:** Yes

### EventCard
- **File:** `src/components/composites/EventCard.tsx`
- **Export:** `export const EventCard = memo(EventCardComponent)`
- **Props:** `EventCardProps` — event, onPress, style
- **Memo:** Yes
- **DisplayName:** Yes

### ExpirationPicker
- **File:** `src/components/composites/ExpirationPicker.tsx`
- **Export:** `export const ExpirationPicker = memo(ExpirationPickerComponent)`
- **Props:** `ExpirationPickerProps` — expirations, selected, onSelect
- **Memo:** Yes
- **DisplayName:** Yes

### ExpirationPill
- **File:** `src/components/composites/ExpirationPill.tsx`
- **Export:** `export const ExpirationPill = memo(ExpirationPillComponent)`
- **Props:** `ExpirationPillProps` — expirations, selected, onSelect
- **Memo:** Yes
- **DisplayName:** Yes

### FinancialStatementTable
- **File:** `src/components/composites/FinancialStatementTable.tsx`
- **Export:** `export const FinancialStatementTable = memo(FinancialStatementTableComponent)`
- **Props:** `FinancialStatementTableProps` — statements, initialType, style
- **Memo:** Yes
- **DisplayName:** Yes

### FormField
- **File:** `src/components/composites/FormField.tsx`
- **Export:** `export const FormField = memo(FormFieldComponent)`
- **Props:** `FormFieldProps` — label, value, onChangeText, placeholder, style, keyboardType, secureTextEntry, error, required, onSubmitEditing
- **Memo:** Yes
- **DisplayName:** Yes

### FuturesListItem
- **File:** `src/components/composites/FuturesListItem.tsx`
- **Export:** `export const FuturesListItem = memo(FuturesListItemComponent)`
- **Props:** `FuturesListItemProps` — contract, isSelected, onPress
- **Memo:** Yes
- **DisplayName:** Yes

### FuturesPositionListItem
- **File:** `src/components/composites/FuturesPositionListItem.tsx`
- **Export:** `export const FuturesPositionListItem = memo(FuturesPositionListItemComponent)`
- **Props:** `FuturesPositionListItemProps` — position, onPress
- **Memo:** Yes
- **DisplayName:** Yes

### FuturesTradeSheet
- **File:** `src/components/composites/FuturesTradeSheet.tsx`
- **Export:** `export const FuturesTradeSheet = memo(FuturesTradeSheetComponent)`
- **Props:** `FuturesTradeSheetProps` — contract, side, onClose, onConfirm
- **Memo:** Yes
- **DisplayName:** Yes

### GenerateApiKeyForm
- **File:** `src/components/composites/GenerateApiKeyForm.tsx`
- **Export:** `export const GenerateApiKeyForm = memo(GenerateApiKeyFormComponent)`
- **Props:** `GenerateApiKeyFormProps` — visible, onClose, onGenerate
- **Memo:** Yes
- **DisplayName:** Yes

### GoLiveCTA
- **File:** `src/components/composites/GoLiveCTA.tsx`
- **Export:** `export const GoLiveCTA = memo(GoLiveCTAComponent)`
- **Props:** `GoLiveCTAProps` — onGoLive
- **Memo:** Yes
- **DisplayName:** Yes

### GreeksDisplay
- **File:** `src/components/composites/GreeksDisplay.tsx`
- **Export:** `export const GreeksDisplay = memo(GreeksDisplayComponent)`
- **Props:** `GreeksDisplayProps` — delta, gamma, theta, vega
- **Memo:** Yes
- **DisplayName:** Yes

### HoldingsListItem
- **File:** `src/components/composites/HoldingsListItem.tsx`
- **Export:** `export const HoldingsListItem = memo(HoldingsListItemComponent)`
- **Props:** `HoldingsListItemProps` — holding, onPress
- **Memo:** Yes
- **DisplayName:** Yes

### HorizontalPillSelector
- **File:** `src/components/composites/HorizontalPillSelector.tsx`
- **Export:** `export const HorizontalPillSelector = memo(HorizontalPillSelectorComponent)`
- **Props:** `HorizontalPillSelectorProps` — expiries, selected, onSelect
- **Memo:** Yes
- **DisplayName:** Yes

### IndicatorSelector
- **File:** `src/components/composites/IndicatorSelector.tsx`
- **Export:** `export const IndicatorSelector = memo(IndicatorSelectorComponent)`
- **Props:** `IndicatorSelectorProps` — available, selected, onToggle
- **Memo:** Yes
- **DisplayName:** Yes

### InteractiveChart
- **File:** `src/components/composites/InteractiveChart.tsx`
- **Export:** `export const InteractiveChart = memo(InteractiveChartComponent)`
- **Props:** `InteractiveChartProps` — data, type, height, showGrid, color
- **Memo:** Yes
- **DisplayName:** Yes

### InteractivePriceChart
- **File:** `src/components/composites/InteractivePriceChart.tsx`
- **Export:** `export const InteractivePriceChart = memo(InteractivePriceChartComponent)`
- **Props:** `InteractivepricechartProps` — children, style, data
- **Memo:** Yes
- **DisplayName:** Yes

### InvestmentInputSheetLayout
- **File:** `src/components/composites/InvestmentInputSheetLayout.tsx`
- **Export:** `export const InvestmentInputSheetLayout = memo(InvestmentInputSheetLayoutComponent)`
- **Props:** `InvestmentInputSheetLayoutProps` — portfolioName, minInvestment, assets, visible, onClose, onInvest
- **Memo:** Yes
- **DisplayName:** Yes

### InviteFriendButton
- **File:** `src/components/composites/InviteFriendButton.tsx`
- **Export:** `export const InviteFriendButton = memo(InviteFriendButtonComponent)`
- **Props:** `InviteFriendButtonProps` — referralCode, onPress, style
- **Memo:** Yes
- **DisplayName:** Yes

### LanguageSelector
- **File:** `src/components/composites/LanguageSelector.tsx`
- **Export:** `export const LanguageSelector = memo(LanguageSelectorComponent)`
- **Props:** `LanguageSelectorProps` — value, onValueChange, style
- **Memo:** Yes
- **DisplayName:** Yes

### Leaderboard
- **File:** `src/components/composites/Leaderboard.tsx`
- **Export:** `export const Leaderboard = memo(LeaderboardComponent)`
- **Props:** `LeaderboardProps` — children, style
- **Memo:** Yes
- **DisplayName:** Yes

### LeaderboardItem
- **File:** `src/components/composites/LeaderboardItem.tsx`
- **Export:** `export default memo(LeaderboardItemComponent)` / `export { LeaderboardItemComponent as LeaderboardItem }`
- **Props:** `LeaderboardItemProps` — leader, onPress
- **Memo:** Yes
- **DisplayName:** Yes

### LeaderboardList
- **File:** `src/components/composites/LeaderboardList.tsx`
- **Export:** `export const LeaderboardList = memo(LeaderboardListComponent)`
- **Props:** `LeaderboardlistProps` — children, style, data, renderItem
- **Memo:** Yes
- **DisplayName:** Yes

### LeaderboardRow
- **File:** `src/components/composites/LeaderboardRow.tsx`
- **Export:** `export const LeaderboardRow = memo(LeaderboardRowComponent)`
- **Props:** `LeaderboardRowProps` — entry, scoreLabel, onPress, style
- **Memo:** Yes
- **DisplayName:** Yes

### LossLimitSetting
- **File:** `src/components/composites/LossLimitSetting.tsx`
- **Export:** `export const LossLimitSetting = memo(LossLimitSettingComponent)`
- **Props:** `LossLimitSettingProps` — limits, onLimitChange, onToggle, style
- **Memo:** Yes
- **DisplayName:** Yes

### MarketStateIndicator
- **File:** `src/components/composites/MarketStateIndicator.tsx`
- **Export:** `export const MarketStateIndicator = memo(MarketStateIndicatorComponent)`
- **Props:** `MarketStateIndicatorProps` — value, previousValue, size, style, showTrend
- **Memo:** Yes
- **DisplayName:** Yes

### MarketTicker
- **File:** `src/components/composites/MarketTicker.tsx`
- **Export:** `export const MarketTicker = memo(MarketTickerComponent)`
- **Props:** `MarkettickerProps` — children, style
- **Memo:** Yes
- **DisplayName:** Yes

### MetricChip
- **File:** `src/components/composites/MetricChip.tsx`
- **Export:** `export const MetricChip = memo(MetricChipComponent)`
- **Props:** `MetricChipProps` — label, value, trend, onPress, style
- **Memo:** Yes
- **DisplayName:** Yes

### MilestoneCard
- **File:** `src/components/composites/MilestoneCard.tsx`
- **Export:** `export const MilestoneCard = memo(MilestoneCardComponent)`
- **Props:** `MilestoneCardProps` — milestone, onShare, style
- **Memo:** Yes
- **DisplayName:** Yes

### ModeAwareLabel
- **File:** `src/components/composites/ModeAwareLabel.tsx`
- **Export:** `export const ModeAwareLabel = memo(ModeAwareLabelComponent)`
- **Props:** `ModeAwareLabelProps` — simple, advanced, style
- **Memo:** Yes
- **DisplayName:** Yes

### ModuleListItem
- **File:** `src/components/composites/ModuleListItem.tsx`
- **Export:** `export const ModuleListItem = memo(ModuleListItemComponent)`
- **Props:** `ModuleListItemProps` — module, onPress, style
- **Memo:** Yes
- **DisplayName:** Yes

### NotificationBanner
- **File:** `src/components/composites/NotificationBanner.tsx`
- **Export:** `export const NotificationBanner = memo(NotificationBannerComponent)`
- **Props:** `NotificationBannerProps` — type, message, onDismiss, onPress, style
- **Memo:** Yes
- **DisplayName:** Yes

### NotificationItem
- **File:** `src/components/composites/NotificationItem.tsx`
- **Export:** `export const NotificationItem = memo(NotificationItemComponent)`
- **Props:** `NotificationItemProps` — notification, onPress, style
- **Memo:** Yes
- **DisplayName:** Yes

### NotificationPopup
- **File:** `src/components/composites/NotificationPopup.tsx`
- **Export:** `export const NotificationPopup = memo(NotificationPopupComponent)`
- **Props:** `NotificationPopupProps` — visible, type, title, message, onDismiss, style
- **Memo:** Yes
- **DisplayName:** Yes

### NotificationSettingsRow
- **File:** `src/components/composites/NotificationSettingsRow.tsx`
- **Export:** `export const NotificationSettingsRow = memo(NotificationSettingsRowComponent)`
- **Props:** `NotificationSettingsRowProps` — title, description, iconName, enabled, onToggle, style
- **Memo:** Yes
- **DisplayName:** Yes

### OptionsChain
- **File:** `src/components/composites/OptionsChain.tsx`
- **Export:** `const OptionsChain = memo(OptionsChainComponent)` / `export { OptionsChain }`
- **Props:** `OptionsChainProps` — strikes, calls, puts, showGreeks, onContractPress
- **Memo:** Yes
- **DisplayName:** Yes

### OptionsChainRow
- **File:** `src/components/composites/OptionsChainRow.tsx`
- **Export:** `export const OptionsChainRow = memo(OptionsChainRowComponent)`
- **Props:** `OptionsChainRowProps` — strike, call, put, showGreeks, onContractPress
- **Memo:** Yes
- **DisplayName:** Yes

### OptionsPositionListItem
- **File:** `src/components/composites/OptionsPositionListItem.tsx`
- **Export:** `export const OptionsPositionListItem = memo(OptionsPositionListItemComponent)`
- **Props:** `OptionsPositionListItemProps` — position, onPress
- **Memo:** Yes
- **DisplayName:** Yes

### OrderBook
- **File:** `src/components/composites/OrderBook.tsx`
- **Export:** `export const OrderBook = memo(OrderBookComponent)`
- **Props:** `OrderBookProps` — bids, asks, spread
- **Memo:** Yes
- **DisplayName:** Yes

### OrderEntryCell
- **File:** `src/components/composites/OrderEntryCell.tsx`
- **Export:** `export const OrderEntryCell = memo(OrderEntryCellComponent)`
- **Props:** `OrderEntryCellProps` — side, size, depth, onPress
- **Memo:** Yes
- **DisplayName:** Yes

### OrderEntryForm
- **File:** `src/components/composites/OrderEntryForm.tsx`
- **Export:** `export const OrderEntryForm = memo(OrderEntryFormComponent)`
- **Props:** `OrderentryformProps` — children, style, onSubmit
- **Memo:** Yes
- **DisplayName:** Yes

### OrderForm
- **File:** `src/components/composites/OrderForm.tsx`
- **Export:** `export const OrderForm = memo(OrderFormComponent)`
- **Props:** `OrderformProps` — children, style
- **Memo:** Yes
- **DisplayName:** Yes

### OrderHistoryItem
- **File:** `src/components/composites/OrderHistoryItem.tsx`
- **Export:** `export const OrderHistoryItem = memo(OrderHistoryItemComponent)`
- **Props:** `OrderHistoryItemProps` — order, onPress, style
- **Memo:** Yes
- **DisplayName:** Yes

### OrderTypeSelector
- **File:** `src/components/composites/OrderTypeSelector.tsx`
- **Export:** `export const OrderTypeSelector = memo(OrderTypeSelectorComponent)`
- **Props:** `OrderTypeSelectorProps` — selected, onSelect, side, style
- **Memo:** Yes
- **DisplayName:** Yes

### PayoffChart
- **File:** `src/components/composites/PayoffChart.tsx`
- **Export:** `export const PayoffChart = memo(PayoffChartComponent)`
- **Props:** `PayoffChartProps` — strike, premium, type, currentPrice, height
- **Memo:** Yes
- **DisplayName:** Yes

### PerformanceChart
- **File:** `src/components/composites/PerformanceChart.tsx`
- **Export:** `export const PerformanceChart = memo(PerformanceChartComponent)`
- **Props:** `PerformanceChartProps` — data
- **Memo:** Yes
- **DisplayName:** Yes

### PlandLcard
- **File:** `src/components/composites/PlandLcard.tsx`
- **Export:** `export const PlandLcard = memo(PlandLcardComponent)`
- **Props:** `PlandLcardProps` — children, style, item
- **Memo:** Yes
- **DisplayName:** Yes

### PortfolioCard
- **File:** `src/components/composites/PortfolioCard.tsx`
- **Export:** `export const PortfolioCard = memo(PortfolioCardComponent)`
- **Props:** `PortfolioCardProps` — portfolio, onPress
- **Memo:** Yes
- **DisplayName:** Yes

### PortfolioHeader
- **File:** `src/components/composites/PortfolioHeader.tsx`
- **Export:** `export const PortfolioHeader = memo(PortfolioHeaderComponent)`
- **Props:** `PortfolioheaderProps` — children, style
- **Memo:** Yes
- **DisplayName:** Yes

### PortfolioHealthIndicator
- **File:** `src/components/composites/PortfolioHealthIndicator.tsx`
- **Export:** `export const PortfolioHealthIndicator = memo(PortfolioHealthIndicatorComponent)`
- **Props:** `PortfolioHealthIndicatorProps` — diversificationScore, riskLevel, topHoldingPercent, assetClasses, style
- **Memo:** Yes
- **DisplayName:** Yes

### PortfolioHoldingsList
- **File:** `src/components/composites/PortfolioHoldingsList.tsx`
- **Export:** `export const PortfolioHoldingsList = memo(PortfolioHoldingsListComponent)`
- **Props:** `PortfolioholdingslistProps` — children, style, data, renderItem
- **Memo:** Yes
- **DisplayName:** Yes

### PortfolioSummary
- **File:** `src/components/composites/PortfolioSummary.tsx`
- **Export:** `export const PortfolioSummary = memo(PortfolioSummaryComponent)`
- **Props:** `PortfoliosummaryProps` — children, style
- **Memo:** Yes
- **DisplayName:** Yes

### PortfolioValueSummary
- **File:** `src/components/composites/PortfolioValueSummary.tsx`
- **Export:** `export const PortfolioValueSummary = memo(PortfolioValueSummaryComponent)`
- **Props:** `PortfolioValueSummaryProps` — totalValue, dailyPnl, totalPnl, dailyPnlPercent, totalPnlPercent, onPress
- **Memo:** Yes
- **DisplayName:** Yes

### PostCard
- **File:** `src/components/composites/PostCard.tsx`
- **Export:** `export const PostCard = memo(PostCardComponent)`
- **Props:** `PostCardProps` — post, onLike, onComment, onShare, onPress, onSymbolPress, style
- **Memo:** Yes
- **DisplayName:** Yes

### PostInput
- **File:** `src/components/composites/PostInput.tsx`
- **Export:** `export const PostInput = memo(PostInputComponent)`
- **Props:** `PostInputProps` — onPost, maxLength, style
- **Memo:** Yes
- **DisplayName:** Yes

### PredictionPoll
- **File:** `src/components/composites/PredictionPoll.tsx`
- **Export:** `export const PredictionPoll = memo(PredictionPollComponent)`
- **Props:** `PredictionPollProps` — poll, onVote, style
- **Memo:** Yes
- **DisplayName:** Yes

### PriceAlertCard
- **File:** `src/components/composites/PriceAlertCard.tsx`
- **Export:** `export const PriceAlertCard = memo(PriceAlertCardComponent)`
- **Props:** `PriceAlertCardProps` — alert, onDelete, onToggle, style
- **Memo:** Yes
- **DisplayName:** Yes

### PriceInput
- **File:** `src/components/composites/PriceInput.tsx`
- **Export:** `export const PriceInput = memo(PriceInputComponent)`
- **Props:** `PriceInputProps` — value, onChange, label, placeholder, currency, error, style
- **Memo:** Yes
- **DisplayName:** Yes

### PriceLevelRow
- **File:** `src/components/composites/PriceLevelRow.tsx`
- **Export:** `export const PriceLevelRow = memo(PriceLevelRowComponent)`
- **Props:** `PriceLevelRowProps` — level, workingOrder, maxSize, maxVolume, onBidPress, onAskPress, onCancelOrder
- **Memo:** Yes
- **DisplayName:** Yes

### QuantitySelector
- **File:** `src/components/composites/QuantitySelector.tsx`
- **Export:** `export const QuantitySelector = memo(QuantitySelectorComponent)`
- **Props:** `QuantitySelectorProps` — quantity, onQuantityChange, presets
- **Memo:** Yes
- **DisplayName:** Yes

### QuickActionSheet
- **File:** `src/components/composites/QuickActionSheet.tsx`
- **Export:** `export const QuickActionSheet = memo(QuickActionSheetComponent)`
- **Props:** N/A (no exported props interface)
- **Memo:** Yes
- **DisplayName:** Yes

### QuickAmountSelector
- **File:** `src/components/composites/QuickAmountSelector.tsx`
- **Export:** `export const QuickAmountSelector = memo(QuickAmountSelectorComponent)`
- **Props:** `QuickAmountSelectorProps` — selected, onSelect, currency, style
- **Memo:** Yes
- **DisplayName:** Yes

### QuizQuestion
- **File:** `src/components/composites/QuizQuestion.tsx`
- **Export:** `export const QuizQuestion = memo(QuizQuestionComponent)`
- **Props:** `QuizQuestionProps` — question, onAnswer, answered, selectedIndex, style
- **Memo:** Yes
- **DisplayName:** Yes

### ReferralCodeDisplay
- **File:** `src/components/composites/ReferralCodeDisplay.tsx`
- **Export:** `export const ReferralCodeDisplay = memo(ReferralCodeDisplayComponent)`
- **Props:** `ReferralCodeDisplayProps` — stats, onShare, style
- **Memo:** Yes
- **DisplayName:** Yes

### ReferralHistoryList
- **File:** `src/components/composites/ReferralHistoryList.tsx`
- **Export:** `export const ReferralHistoryList = memo(ReferralHistoryListComponent)`
- **Props:** `ReferralHistoryListProps` — entries, style
- **Memo:** Yes
- **DisplayName:** Yes

### RevokeApiKeyConfirmation
- **File:** `src/components/composites/RevokeApiKeyConfirmation.tsx`
- **Export:** `export const RevokeApiKeyConfirmation = memo(RevokeApiKeyConfirmationComponent)`
- **Props:** `RevokeApiKeyConfirmationProps` — visible, apiKey, onConfirm, onCancel
- **Memo:** Yes
- **DisplayName:** Yes

### RewardConfirmation
- **File:** `src/components/composites/RewardConfirmation.tsx`
- **Export:** `export const RewardConfirmation = memo(RewardConfirmationComponent)`
- **Props:** `RewardConfirmationProps` — visible, reward, moduleName, onContinue
- **Memo:** Yes
- **DisplayName:** Yes

### RewardConfirmationLayout
- **File:** `src/components/composites/RewardConfirmationLayout.tsx`
- **Export:** `export const RewardConfirmationLayout = memo(RewardConfirmationLayoutComponent)`
- **Props:** `RewardConfirmationLayoutProps` — visible, moduleTitle, rewardAmount, newBalance, onDismiss, onViewModules
- **Memo:** Yes
- **DisplayName:** Yes

### RiskScoreIndicator
- **File:** `src/components/composites/RiskScoreIndicator.tsx`
- **Export:** `export default memo(RiskScoreIndicatorComponent)` / `export { RiskScoreIndicatorComponent as RiskScoreIndicator }`
- **Props:** `RiskScoreIndicatorProps` — score, size
- **Memo:** Yes
- **DisplayName:** Yes

### RiskWarningBanner
- **File:** `src/components/composites/RiskWarningBanner.tsx`
- **Export:** `export const RiskWarningBanner = memo(RiskWarningBannerComponent)`
- **Props:** `RiskWarningBannerProps` — instrument, riskLevel, onDismiss, style
- **Memo:** Yes
- **DisplayName:** Yes

### SecurityOption
- **File:** `src/components/composites/SecurityOption.tsx`
- **Export:** `export const SecurityOption = memo(SecurityOptionComponent)`
- **Props:** `SecurityOptionProps` — label, description, enabled, onEnabledChange, style, badge
- **Memo:** Yes
- **DisplayName:** Yes

### SentimentIndicator
- **File:** `src/components/composites/SentimentIndicator.tsx`
- **Export:** `export const SentimentIndicator = memo(SentimentIndicatorComponent)`
- **Props:** `SentimentIndicatorProps` — buyPercent, symbol, style
- **Memo:** Yes
- **DisplayName:** Yes

### ShareButtons
- **File:** `src/components/composites/ShareButtons.tsx`
- **Export:** `export const ShareButtons = memo(ShareButtonsComponent)`
- **Props:** `ShareButtonsProps` — onShare, style
- **Memo:** Yes
- **DisplayName:** Yes

### ShareCard
- **File:** `src/components/composites/ShareCard.tsx`
- **Export:** `export const ShareCard = memo(ShareCardComponent)`
- **Props:** `ShareCardProps` — data, template, showQR, showUsername, children, style
- **Memo:** Yes
- **DisplayName:** Yes

### ShareCardCustomizer
- **File:** `src/components/composites/ShareCardCustomizer.tsx`
- **Export:** `export const ShareCardCustomizer = memo(ShareCardCustomizerComponent)`
- **Props:** `ShareCardCustomizerProps` — selectedTemplate, onTemplateChange, showChart, onShowChartChange, showUsername, onShowUsernameChange, showQR, onShowQRChange, style
- **Memo:** Yes
- **DisplayName:** Yes

### ShareCardTemplate
- **File:** `src/components/composites/ShareCardTemplate.tsx`
- **Export:** `export const ShareCardTemplate = memo(ShareCardTemplateComponent)`
- **Props:** `ShareCardTemplateProps` — data, template, style
- **Memo:** Yes
- **DisplayName:** Yes

### ShareSheet
- **File:** `src/components/composites/ShareSheet.tsx`
- **Export:** `export const ShareSheet = memo(ShareSheetComponent)`
- **Props:** `ShareSheetProps` — onShare, visible, onClose, style
- **Memo:** Yes
- **DisplayName:** Yes

### ShareableChart
- **File:** `src/components/composites/ShareableChart.tsx`
- **Export:** `export const ShareableChart = memo(ShareableChartComponent)`
- **Props:** `ShareableChartProps` — children, assetName, watermark
- **Memo:** Yes
- **DisplayName:** Yes

### SimpleTradingView
- **File:** `src/components/composites/SimpleTradingView.tsx`
- **Export:** `export const SimpleTradingView = memo(SimpleTradingViewComponent)`
- **Props:** `SimpleTradingViewProps` — symbol, name, price, change, changePercent, onOrderPlace
- **Memo:** Yes
- **DisplayName:** Yes

### StockCard
- **File:** `src/components/composites/StockCard.tsx`
- **Export:** `export const StockCard = memo(StockCardComponent)`
- **Props:** `StockcardProps` — children, style, item
- **Memo:** Yes
- **DisplayName:** Yes

### StockScreenerForm
- **File:** `src/components/composites/StockScreenerForm.tsx`
- **Export:** `export const StockScreenerForm = memo(StockScreenerFormComponent)`
- **Props:** `StockScreenerFormProps` — onApply, results, style
- **Memo:** Yes
- **DisplayName:** Yes

### StrategyLegInput
- **File:** `src/components/composites/StrategyLegInput.tsx`
- **Export:** `export const StrategyLegInput = memo(StrategyLegInputComponent)`
- **Props:** `StrategyLegInputProps` — leg, index, onUpdate, onRemove, style
- **Memo:** Yes
- **DisplayName:** Yes

### StrategyTemplateCard
- **File:** `src/components/composites/StrategyTemplateCard.tsx`
- **Export:** `export const StrategyTemplateCard = memo(StrategyTemplateCardComponent)`
- **Props:** `StrategyTemplateCardProps` — template, onSelect, style
- **Memo:** Yes
- **DisplayName:** Yes

### StreakCounter
- **File:** `src/components/composites/StreakCounter.tsx`
- **Export:** `export const StreakCounter = memo(StreakCounterComponent)`
- **Props:** `StreakCounterProps` — streak, bestStreak, style
- **Memo:** Yes
- **DisplayName:** Yes

### SwipeToConfirmButton
- **File:** `src/components/composites/SwipeToConfirmButton.tsx`
- **Export:** `export const SwipeToConfirmButton = memo(SwipeToConfirmButtonComponent)`
- **Props:** `SwipeToConfirmButtonProps` — text, onConfirm, disabled, variant
- **Memo:** Yes
- **DisplayName:** Yes

### TakeABreakModal
- **File:** `src/components/composites/TakeABreakModal.tsx`
- **Export:** `export const TakeABreakModal = memo(TakeABreakModalComponent)`
- **Props:** `TakeABreakModalProps` — visible, onClose, onConfirm
- **Memo:** Yes
- **DisplayName:** Yes

### TappableCard
- **File:** `src/components/composites/TappableCard.tsx`
- **Export:** `export const TappableCard = memo(TappableCardComponent)`
- **Props:** `TappableCardProps` — children, onPress, onLongPress, style, feedback, disabled
- **Memo:** Yes
- **DisplayName:** Yes

### ThemeSelector
- **File:** `src/components/composites/ThemeSelector.tsx`
- **Export:** `export const ThemeSelector = memo(ThemeSelectorComponent)`
- **Props:** `ThemeSelectorProps` — value, onValueChange
- **Memo:** Yes
- **DisplayName:** Yes

### ThemedButton
- **File:** `src/components/composites/ThemedButton.tsx`
- **Export:** `export const ThemedButton = memo(ThemedButtonComponent)`
- **Props:** `ThemedButtonProps` — children, variant, style, onPress, disabled, loading
- **Memo:** Yes
- **DisplayName:** Yes

### TimeframeSelector
- **File:** `src/components/composites/TimeframeSelector.tsx`
- **Export:** `export const TimeframeSelector = memo(TimeframeSelectorComponent)`
- **Props:** `TimeframeSelectorProps` — selected, onTimeframeChange, available
- **Memo:** Yes
- **DisplayName:** Yes

### TradeBottomSheet
- **File:** `src/components/composites/TradeBottomSheet.tsx`
- **Export:** `export const TradeBottomSheet = memo(TradeBottomSheetComponent)`
- **Props:** `TradeBottomSheetProps` — symbol, expiry, lastPrice, bid, ask, contractSize, marginRequirement, onClose, onOrderPlace, type, quantity
- **Memo:** Yes
- **DisplayName:** Yes

### TradeExecutionPanel
- **File:** `src/components/composites/TradeExecutionPanel.tsx`
- **Export:** `export const TradeExecutionPanel = memo(TradeExecutionPanelComponent)`
- **Props:** `TradeExecutionPanelProps` — symbol, currentPrice, onTradeExecute
- **Memo:** Yes
- **DisplayName:** Yes

### TradePanel
- **File:** `src/components/composites/TradePanel.tsx`
- **Export:** `export const TradePanel = memo(TradePanelComponent)`
- **Props:** `TradepanelProps` — children, style
- **Memo:** Yes
- **DisplayName:** Yes

### TradingInterface
- **File:** `src/components/composites/TradingInterface.tsx`
- **Export:** `export const TradingInterface = memo(TradingInterfaceComponent)`
- **Props:** `TradingInterfaceProps` (type alias of `SimpleTradingViewProps`)
- **Memo:** Yes
- **DisplayName:** Yes

### TransactionHistoryList
- **File:** `src/components/composites/TransactionHistoryList.tsx`
- **Export:** `export const TransactionHistoryList = memo(TransactionHistoryListComponent)`
- **Props:** `TransactionhistorylistProps` — children, style, data, renderItem
- **Memo:** Yes
- **DisplayName:** Yes

### TransactionHistoryRow
- **File:** `src/components/composites/TransactionHistoryRow.tsx`
- **Export:** `export const TransactionHistoryRow = memo(TransactionHistoryRowComponent)`
- **Props:** `TransactionHistoryRowProps` — transaction, onPress
- **Memo:** Yes
- **DisplayName:** Yes

### TrendingTopicsList
- **File:** `src/components/composites/TrendingTopicsList.tsx`
- **Export:** `export const TrendingTopicsList = memo(TrendingTopicsListComponent)`
- **Props:** `TrendingTopicsListProps` — topics, onTopicPress, style
- **Memo:** Yes
- **DisplayName:** Yes

### VolumeProfileBar
- **File:** `src/components/composites/VolumeProfileBar.tsx`
- **Export:** `export const VolumeProfileBar = memo(VolumeProfileBarComponent)`
- **Props:** `VolumeProfileBarProps` — volume, maxVolume, isPOC
- **Memo:** Yes
- **DisplayName:** Yes

### WebhookConfigCard
- **File:** `src/components/composites/WebhookConfigCard.tsx`
- **Export:** `export const WebhookConfigCard = memo(WebhookConfigCardComponent)`
- **Props:** `WebhookConfigCardProps` — webhook, onSave
- **Memo:** Yes
- **DisplayName:** Yes

### WorkingOrderIndicator
- **File:** `src/components/composites/WorkingOrderIndicator.tsx`
- **Export:** `export const WorkingOrderIndicator = memo(WorkingOrderIndicatorComponent)`
- **Props:** `WorkingOrderIndicatorProps` — order, onCancel, onModify
- **Memo:** Yes
- **DisplayName:** Yes

### XPProgressBar
- **File:** `src/components/composites/XPProgressBar.tsx`
- **Export:** `export const XPProgressBar = memo(XPProgressBarComponent)`
- **Props:** `XPProgressBarProps` — level, currentXP, nextLevelXP, totalXP, style
- **Memo:** Yes
- **DisplayName:** Yes

---

## Tier 2: Layouts

### AdvancedDesktopWorkspace
- **File:** `src/components/layouts/AdvancedDesktopWorkspace.tsx`
- **Export:** `export const AdvancedDesktopWorkspace = memo(AdvancedDesktopWorkspaceComponent)`
- **Props:** `AdvancedDesktopWorkspaceProps` — children, panels, onPanelClose
- **Memo:** Yes
- **DisplayName:** Yes

### ApiSettingsLayout
- **File:** `src/components/layouts/ApiSettingsLayout.tsx`
- **Export:** `export const ApiSettingsLayout = memo(ApiSettingsLayoutComponent)`
- **Props:** `ApiSettingsLayoutProps` — keys, webhook, endpoints, usageStats, requests24h, rateLimit, rateLimitUsed
- **Memo:** Yes
- **DisplayName:** Yes

### AppLayout
- **File:** `src/components/layouts/AppLayout.tsx`
- **Export:** `export const AppLayout = memo(AppLayoutComponent)`
- **Props:** N/A (no exported props interface)
- **Memo:** Yes
- **DisplayName:** Yes

### CommunityFeedLayout
- **File:** `src/components/layouts/CommunityFeedLayout.tsx`
- **Export:** `export const CommunityFeedLayout = memo(CommunityFeedLayoutComponent)`
- **Props:** `CommunityFeedLayoutProps` — posts, topics, onLike, onComment, onShare, onPostPress, onPost, onTopicPress, onSymbolPress, onBack, style
- **Memo:** Yes
- **DisplayName:** Yes

### CompetitionsListLayout
- **File:** `src/components/layouts/CompetitionsListLayout.tsx`
- **Export:** `export const CompetitionsListLayout = memo(CompetitionsListLayoutComponent)`
- **Props:** `CompetitionsListLayoutProps` — competitions, onCompetitionPress, onJoin, onCreateLeague, onBack, style
- **Memo:** Yes
- **DisplayName:** Yes

### CopyTraderConfirmationLayout
- **File:** `src/components/layouts/CopyTraderConfirmationLayout.tsx`
- **Export:** `export default memo(CopyTraderConfirmationLayoutComponent)` / `export { ... as CopyTraderConfirmationLayout }`
- **Props:** `CopyTraderConfirmationLayoutProps` — leader, allocation, stopLoss, maxAllocation, onAllocationChange, onStopLossChange, onConfirm, onCancel
- **Memo:** Yes
- **DisplayName:** Yes

### CopyTradingLeaderboardLayout
- **File:** `src/components/layouts/CopyTradingLeaderboardLayout.tsx`
- **Export:** `export default memo(CopyTradingLeaderboardLayoutComponent)` / `export { ... as CopyTradingLeaderboardLayout }`
- **Props:** `CopyTradingLeaderboardLayoutProps` — leaders, onLeaderPress, onSearch, onBack
- **Memo:** Yes
- **DisplayName:** Yes

### CuratedPortfoliosScreenLayout
- **File:** `src/components/layouts/CuratedPortfoliosScreenLayout.tsx`
- **Export:** `export const CuratedPortfoliosScreenLayout = memo(CuratedPortfoliosScreenLayoutComponent)`
- **Props:** `CuratedPortfoliosScreenLayoutProps` — portfolios, onPortfolioPress, onBack
- **Memo:** Yes
- **DisplayName:** Yes

### DashboardCardLayout
- **File:** `src/components/layouts/DashboardCardLayout.tsx`
- **Export:** `export const DashboardCardLayout = memo(DashboardCardLayoutComponent)`
- **Props:** `DashboardCardLayoutProps` — children, numColumns, style
- **Memo:** Yes
- **DisplayName:** Yes

### DemoModeScreenLayout
- **File:** `src/components/layouts/DemoModeScreenLayout.tsx`
- **Export:** `export const DemoModeScreenLayout = memo(DemoModeScreenLayoutComponent)`
- **Props:** `DemoModeScreenLayoutProps` — balance, dailyPnl, totalPnl, chartData
- **Memo:** Yes
- **DisplayName:** Yes

### FuturesTabLayout
- **File:** `src/components/layouts/FuturesTabLayout.tsx`
- **Export:** `export const FuturesTabLayout = memo(FuturesTabLayoutComponent)`
- **Props:** `FuturesTabLayoutProps` — contracts, selectedContract, positions, marginHealth, onContractSelect, onBuy, onSell, onBack
- **Memo:** Yes
- **DisplayName:** Yes

### HeaderWithDemoBanner
- **File:** `src/components/layouts/HeaderWithDemoBanner.tsx`
- **Export:** `export const HeaderWithDemoBanner = memo(HeaderWithDemoBannerComponent)`
- **Props:** `HeaderWithDemoBannerProps` — title, subtitle
- **Memo:** Yes
- **DisplayName:** Yes

### HeaderWithTabs
- **File:** `src/components/layouts/HeaderWithTabs.tsx`
- **Export:** `export const HeaderWithTabs = memo(HeaderWithTabsComponent)`
- **Props:** `HeaderWithTabsProps` — selectedTab, onTabChange
- **Memo:** Yes
- **DisplayName:** Yes

### LeaderProfileLayout
- **File:** `src/components/layouts/LeaderProfileLayout.tsx`
- **Export:** `export default memo(LeaderProfileLayoutComponent)` / `export { ... as LeaderProfileLayout }`
- **Props:** `LeaderProfileLayoutProps` — leader, chartData
- **Memo:** Yes
- **DisplayName:** Yes

### LeaderboardScreenLayout
- **File:** `src/components/layouts/LeaderboardScreenLayout.tsx`
- **Export:** `export const LeaderboardScreenLayout = memo(LeaderboardScreenLayoutComponent)`
- **Props:** `LeaderboardScreenLayoutProps` — entries, currentUserEntry
- **Memo:** Yes
- **DisplayName:** Yes

### LeagueDetailLayout
- **File:** `src/components/layouts/LeagueDetailLayout.tsx`
- **Export:** `export const LeagueDetailLayout = memo(LeagueDetailLayoutComponent)`
- **Props:** `LeagueDetailLayoutProps` — league, members, inviteCode, onInvite, onLeave, onBack, style
- **Memo:** Yes
- **DisplayName:** Yes

### LearnAndEarnHubLayout
- **File:** `src/components/layouts/LearnAndEarnHubLayout.tsx`
- **Export:** `export const LearnAndEarnHubLayout = memo(LearnAndEarnHubLayoutComponent)`
- **Props:** `LearnAndEarnHubLayoutProps` — modules, totalCreditsEarned, modulesCompleted, onModulePress, onBack
- **Memo:** Yes
- **DisplayName:** Yes

### LiveEventsScreenLayout
- **File:** `src/components/layouts/LiveEventsScreenLayout.tsx`
- **Export:** `export const LiveEventsScreenLayout = memo(LiveEventsScreenLayoutComponent)`
- **Props:** `LiveEventsScreenLayoutProps` — events, activeBanner
- **Memo:** Yes
- **DisplayName:** Yes

### MarketDataScreenLayout
- **File:** `src/components/layouts/MarketDataScreenLayout.tsx`
- **Export:** `export const MarketDataScreenLayout = memo(MarketDataScreenLayoutComponent)`
- **Props:** `MarketDataScreenLayoutProps` — symbol, name, currentPrice, change, changePercent, chartData, metrics, onTimeframeChange, onIndicatorToggle, onBack, onTrade
- **Memo:** Yes
- **DisplayName:** Yes

### NotificationCenterLayout
- **File:** `src/components/layouts/NotificationCenterLayout.tsx`
- **Export:** `export const NotificationCenterLayout = memo(NotificationCenterLayoutComponent)`
- **Props:** `NotificationCenterLayoutProps` — notifications, onNotificationPress, onMarkAllRead, onClearAll, onBack, style
- **Memo:** Yes
- **DisplayName:** Yes

### NotificationSettingsLayout
- **File:** `src/components/layouts/NotificationSettingsLayout.tsx`
- **Export:** `export const NotificationSettingsLayout = memo(NotificationSettingsLayoutComponent)`
- **Props:** `NotificationSettingsLayoutProps` — settings, onToggle, onBack, style
- **Memo:** Yes
- **DisplayName:** Yes

### OnboardingModuleLayout
- **File:** `src/components/layouts/OnboardingModuleLayout.tsx`
- **Export:** `export const OnboardingModuleLayout = memo(OnboardingModuleLayoutComponent)`
- **Props:** `OnboardingModuleLayoutProps` — firstModule, onStartLearning, onSkip
- **Memo:** Yes
- **DisplayName:** Yes

### OnboardingScreenLayout
- **File:** `src/components/layouts/OnboardingScreenLayout.tsx`
- **Export:** `export const OnboardingScreenLayout = memo(OnboardingScreenLayoutComponent)`
- **Props:** `OnboardingScreenLayoutProps` — accountType, onAccountTypeChange, interfaceMode, onInterfaceModeChange, onComplete, onBack
- **Memo:** Yes
- **DisplayName:** Yes

### OptionsChainLayout
- **File:** `src/components/layouts/OptionsChainLayout.tsx`
- **Export:** `export const OptionsChainLayout = memo(OptionsChainLayoutComponent)`
- **Props:** `OptionsChainLayoutProps` — symbol, currentPrice, strikes, calls, puts, expirations, selectedExpiration, showGreeks, onExpirationChange, onContractPress, selectedContract
- **Memo:** Yes
- **DisplayName:** Yes

### OptionsTabLayout
- **File:** `src/components/layouts/OptionsTabLayout.tsx`
- **Export:** `export const OptionsTabLayout = memo(OptionsTabLayoutComponent)`
- **Props:** `OptionsTabLayoutProps` — symbol, currentPrice, changePercent, strikes, calls, puts, expirations, onBack
- **Memo:** Yes
- **DisplayName:** Yes

### OrderHistoryScreen
- **File:** `src/components/layouts/OrderHistoryScreen.tsx`
- **Export:** `export const OrderHistoryScreen = memo(OrderHistoryScreenComponent)`
- **Props:** `OrderHistoryScreenProps` — orders, onOrderPress
- **Memo:** Yes
- **DisplayName:** Yes

### PortfolioDetailLayout
- **File:** `src/components/layouts/PortfolioDetailLayout.tsx`
- **Export:** `export const PortfolioDetailLayout = memo(PortfolioDetailLayoutComponent)`
- **Props:** `PortfolioDetailLayoutProps` — portfolio, chartData
- **Memo:** Yes
- **DisplayName:** Yes

### PortfolioScreenLayout
- **File:** `src/components/layouts/PortfolioScreenLayout.tsx`
- **Export:** `export const PortfolioScreenLayout = memo(PortfolioScreenLayoutComponent)`
- **Props:** `PortfolioScreenLayoutProps` — totalValue, dailyPnl, totalPnl, dailyPnlPercent, totalPnlPercent, chartData
- **Memo:** Yes
- **DisplayName:** Yes

### PositionRow
- **File:** `src/components/layouts/PositionRow.tsx`
- **Export:** `export const PositionRow = memo(PositionRowComponent)`
- **Props:** `PositionRowProps` — contract, type, quantity, entryPrice, currentPrice, unrealizedPnl, margin, liquidationPrice, onPress
- **Memo:** Yes
- **DisplayName:** Yes

### PostDetailLayout
- **File:** `src/components/layouts/PostDetailLayout.tsx`
- **Export:** `export const PostDetailLayout = memo(PostDetailLayoutComponent)`
- **Props:** `PostDetailLayoutProps` — post, comments, onLike, onCommentLike, onBack, onPostComment, onSymbolPress, style
- **Memo:** Yes
- **DisplayName:** Yes

### ProfileGamificationSection
- **File:** `src/components/layouts/ProfileGamificationSection.tsx`
- **Export:** `export const ProfileGamificationSection = memo(ProfileGamificationSectionComponent)`
- **Props:** `ProfileGamificationSectionProps` — level, currentXP, nextLevelXP, totalXP, streak, bestStreak, achievements, dailyChallenge, onClaimChallenge, style
- **Memo:** Yes
- **DisplayName:** Yes

### ReferralProgramScreenLayout
- **File:** `src/components/layouts/ReferralProgramScreenLayout.tsx`
- **Export:** `export const ReferralProgramScreenLayout = memo(ReferralProgramScreenLayoutComponent)`
- **Props:** `ReferralProgramScreenLayoutProps` — stats, entries, onShare, onBack, style
- **Memo:** Yes
- **DisplayName:** Yes

### ResearchCenterLayout
- **File:** `src/components/layouts/ResearchCenterLayout.tsx`
- **Export:** `export const ResearchCenterLayout = memo(ResearchCenterLayoutComponent)`
- **Props:** `ResearchCenterLayoutProps` — screenerResults, onApplyScreener, onStockPress, onBack, style
- **Memo:** Yes
- **DisplayName:** Yes

### ResponsibleTradingSettingsLayout
- **File:** `src/components/layouts/ResponsibleTradingSettingsLayout.tsx`
- **Export:** `export const ResponsibleTradingSettingsLayout = memo(ResponsibleTradingSettingsLayoutComponent)`
- **Props:** `ResponsibleTradingSettingsLayoutProps` — limits, diversificationScore, riskLevel, topHoldingPercent, assetClasses, nudges, onLimitChange, onToggle, onTakeBreak, onDismissNudge, onLearnMore, onBack, style
- **Memo:** Yes
- **DisplayName:** Yes

### SettingsScreenLayout
- **File:** `src/components/layouts/SettingsScreenLayout.tsx`
- **Export:** `export const SettingsScreenLayout = memo(SettingsScreenLayoutComponent)`
- **Props:** `SettingsScreenLayoutProps` — preferencesSection, securitySection, user, name, email
- **Memo:** Yes
- **DisplayName:** Yes

### ShareCardPreviewScreen
- **File:** `src/components/layouts/ShareCardPreviewScreen.tsx`
- **Export:** `export const ShareCardPreviewScreen = memo(ShareCardPreviewScreenComponent)`
- **Props:** `ShareCardPreviewScreenProps` — data, onShare, onBack
- **Memo:** Yes
- **DisplayName:** Yes

### ShareSuccessModal
- **File:** `src/components/layouts/ShareSuccessModal.tsx`
- **Export:** `export const ShareSuccessModal = memo(ShareSuccessModalComponent)`
- **Props:** `ShareSuccessModalProps` — visible, platform, onDone, onViewFeed, style
- **Memo:** Yes
- **DisplayName:** Yes

### SingleFieldLayout
- **File:** `src/components/layouts/SingleFieldLayout.tsx`
- **Export:** `export const SingleFieldLayout = memo(SingleFieldLayoutComponent)`
- **Props:** `SingleFieldLayoutProps` — children, title, subtitle, currentStep, totalSteps, onBack, onNext, canGoNext, onNextLabel
- **Memo:** Yes
- **DisplayName:** Yes

### StockDetailResearchTab
- **File:** `src/components/layouts/StockDetailResearchTab.tsx`
- **Export:** `export const StockDetailResearchTab = memo(StockDetailResearchTabComponent)`
- **Props:** `StockDetailResearchTabProps` — symbol, rating, statements, metrics
- **Memo:** Yes
- **DisplayName:** Yes

### StrategyBuilderLayout
- **File:** `src/components/layouts/StrategyBuilderLayout.tsx`
- **Export:** `export const StrategyBuilderLayout = memo(StrategyBuilderLayoutComponent)`
- **Props:** `StrategyBuilderLayoutProps` — legs, underlying, currentPrice, netDebitCredit, onAddLeg, onUpdateLeg, onRemoveLeg, onExecute, onBacktest, backtestResult, onBack, onBrowseTemplates, style
- **Memo:** Yes
- **DisplayName:** Yes

### TemplateLibraryLayout
- **File:** `src/components/layouts/TemplateLibraryLayout.tsx`
- **Export:** `export const TemplateLibraryLayout = memo(TemplateLibraryLayoutComponent)`
- **Props:** `TemplateLibraryLayoutProps` — templates, onSelectTemplate, onBack, style
- **Memo:** Yes
- **DisplayName:** Yes

### ThemedScreenLayout
- **File:** `src/components/layouts/ThemedScreenLayout.tsx`
- **Export:** `export const ThemedScreenLayout = memo(ThemedScreenLayoutComponent)`
- **Props:** `ThemedScreenLayoutProps` — children, style, contentContainerStyle
- **Memo:** Yes
- **DisplayName:** Yes

### TradeExecutionSheet
- **File:** `src/components/layouts/TradeExecutionSheet.tsx`
- **Export:** `export const TradeExecutionSheet = memo(TradeExecutionSheetComponent)`
- **Props:** `TradeExecutionSheetProps` — symbol, side, currentPrice, onClose, onOrderPlace, type, quantity, price, duration
- **Memo:** Yes
- **DisplayName:** Yes

### TradeExecutionSheetLayout
- **File:** `src/components/layouts/TradeExecutionSheetLayout.tsx`
- **Export:** `export const TradeExecutionSheetLayout = memo(TradeExecutionSheetLayoutComponent)`
- **Props:** `TradeExecutionSheetLayoutProps` — contract, currentPrice, onClose, onOrderPlace, type, strike, quantity
- **Memo:** Yes
- **DisplayName:** Yes

### TradingLadderLayout
- **File:** `src/components/layouts/TradingLadderLayout.tsx`
- **Export:** `export const TradingLadderLayout = memo(TradingLadderLayoutComponent)`
- **Props:** `TradingLadderLayoutProps` — symbol, levels, workingOrders, quantity, onQuantityChange, onBidPress, onAskPress, onCancelOrder, onCancelAll, onFlatten, onBack
- **Memo:** Yes
- **DisplayName:** Yes

---

## Navigation

### FloatingTabBar
- **File:** `src/components/navigation/FloatingTabBar.tsx`
- **Export:** `export const FloatingTabBar = memo(FloatingTabBarComponent)`
- **Props:** Uses `BottomTabBarProps` from `@react-navigation/bottom-tabs`
- **Memo:** Yes
- **DisplayName:** Yes

### TabBarIcon
- **File:** `src/components/navigation/TabBarIcon.tsx`
- **Export:** `export function TabBarIcon(...)`
- **Props:** `TabBarIconProps` (internal) — name, color, size
- **Memo:** No
- **DisplayName:** No

---

## Summary

| Tier | Count |
|------|-------|
| Primitives | 44 |
| Composites | 134 |
| Layouts | 45 |
| Navigation | 2 |
| **Total** | **225** |
