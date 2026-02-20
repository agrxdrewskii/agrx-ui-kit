# AGRX Design Inspiration Analysis

## Sources
1. Dribbble: Treva - Smarter Trading Finance App Landing Page
2. Behance: SafeFound Mobile Banking App Fintech UI/UX Design
3. 8 user-provided screenshots from the SafeFound/Behance project

## Visual Language Extracted

### Background & Depth System
- **Primary background:** Very deep charcoal-black (#0C0C14 to #0E1018 range), NOT pure black
- **Atmospheric glow:** Subtle blue radial gradient emanating from top-center or behind hero cards
- **The glow is NOT a flat color** — it's a soft, diffused radial gradient that creates depth and atmosphere
- **Glow color:** Medium-bright blue (#2E7CF6 to #3B8AFF range) at ~8-12% opacity, fading to transparent
- **No hard shadows anywhere** — depth is created through layering, borders, and the atmospheric glow

### Card System (THE SIGNATURE ELEMENT)
- **Glassy/frosted cards:** Semi-transparent backgrounds with subtle borders
- **Card background:** rgba(255,255,255,0.05) to rgba(255,255,255,0.08) — very subtle white overlay on dark
- **Card border:** 1px solid rgba(255,255,255,0.08) to rgba(255,255,255,0.12) — barely visible edge
- **Card radius:** 20-24px — very generous, soft, modern
- **NO card shadows** — cards float through transparency and border, not elevation
- **Hero balance card:** Has a GRADIENT background — dark blue to slightly lighter blue, creating a glassy "panel" effect
- **The balance card gradient:** Goes from ~rgba(20,40,80,0.6) at top to ~rgba(30,60,120,0.4) at bottom, with a blue-tinted glass feel

### Accent Color System
- **Primary accent:** Bright, vivid blue (#2E7CF6 to #3B8AFF) — used for CTAs, active states, and the promotional banner
- **Promotional banner:** SOLID bright blue (#2E9AFF to #00B4FF) — the only element that uses a fully saturated color
- **CTA buttons:** Blue-to-cyan gradient (left: #2E7CF6, right: #00C6FF) — horizontal gradient, very distinctive
- **The gradient CTA is the signature interaction element** — "Sign Up", "Send", "Selected 1 out of 4" all use it
- **Secondary buttons:** Ghost/outline style with rgba(255,255,255,0.1) background and subtle border

### Typography
- **Font feel:** Thin/light weight for display text, regular weight for body
- **Display/hero numbers:** Very large, thin weight, white (#FFFFFF)
- **Section headers:** Medium weight, white
- **Body text:** Regular weight, rgba(255,255,255,0.6) — muted white
- **Labels/captions:** Regular weight, rgba(255,255,255,0.4) — very muted
- **The "Hello 👋 Robert Albert" greeting** uses a warm, personal tone
- **Font appears to be:** SF Pro or Inter — clean geometric sans-serif

### Icon System
- **Icon style:** Outlined/stroke icons, NOT filled
- **Icon containers:** Rounded squares with rgba(255,255,255,0.08) background, subtle border
- **Icon color:** White at ~60-80% opacity
- **Quick action icons** (Invest, Bills, Invoices, Gift cards): Inside rounded-square containers in a horizontal row

### Specific Component Patterns

#### Bottom Tab Bar
- **Background:** Same as card — semi-transparent dark with subtle border
- **Active tab:** Blue filled circle/pill behind the icon
- **Inactive tabs:** White icons at ~40% opacity
- **Tab bar has a top border:** rgba(255,255,255,0.08)

#### Number Pad (Send Money screen)
- **Keys are rounded squares** with subtle inset/neumorphic feel
- **Key background:** Slightly lighter than screen bg — rgba(255,255,255,0.04)
- **Key border:** Very subtle, almost invisible
- **Key radius:** ~16px
- **Key text:** White, medium weight

#### Selection Cards (Cashback screen)
- **2-column grid** of cards
- **Each card:** Dark bg, subtle border, 16-20px radius
- **Selected state:** Blue border or blue accent indicator
- **Unselected:** Standard subtle border
- **Cards contain imagery** (3D rendered objects in blue tones)

#### Transaction List
- **Avatar circle** with letter initial
- **Name + time** on left, amount on right
- **Clean, minimal spacing**
- **No divider lines** — spacing creates separation

#### Promotional Banner
- **Full-width card** with solid bright blue background
- **Contains:** Text + 3D illustration (gift box)
- **Radius:** Same as other cards (20-24px)
- **This is the ONLY element with a fully saturated blue background**

### Light Theme Adaptation (from component breakout image)
- **Background:** Clean white/off-white (#F5F5F7)
- **Cards:** White with very subtle gray border
- **The balance card in light mode:** Uses the SAME blue gradient but lighter — creates a beautiful contrast
- **Text:** Dark gray/black on white
- **The accent blue stays the same** across both themes

### Key Takeaways for AGRX
1. **Dark-first, atmospheric** — the blue glow behind content creates a premium, immersive feel
2. **Glassy cards** — semi-transparent, no shadows, generous radius
3. **Gradient CTAs** — blue-to-cyan horizontal gradient is the signature interaction pattern
4. **Restrained color use** — 95% of the UI is dark + white text. Blue appears ONLY in: accent elements, CTAs, active states, and the promotional banner
5. **Generous spacing** — lots of breathing room between elements
6. **Thin typography for display** — creates elegance
7. **The overall feel:** Calm, confident, premium. NOT flashy or gamified. Trust through restraint.


## Treva Trading App Mobile Screens (Additional Analysis)

### Portfolio Screen (Left)
- Top: Avatar + name + search icon, greeting style
- Hero: "Total Portfolio" label, then massive "$34,875.77" in white, thin weight
- Below hero: Green "+$8,784.13 (8.78%)" gain indicator
- Two pill buttons: "Deposit" (dark bg, white text) and "Withdraw" (dark bg, white text) — NOT gradient, just subtle dark pills
- "My Portfolio" section with horizontal scroll cards for each stock (AAPL, TSLA)
- Stock cards: Dark bg, logo icon, ticker, price, percentage change in green/red
- "My Watchlists" section below with a list view (icon, ticker, company name, price, change)
- Bottom tab bar: 5 icons, center icon appears to be trade/exchange, active tab has blue highlight

### Stock Detail Screen (Center)
- Back arrow + "AAPL" + "Apple Inc." + heart icon
- Price hero: "$34,875.77" with green "+237.13 (3.84%)"
- Sub-stats row: H/L, Volume, MKT Cap — small muted text
- Tab bar: Chart | Options | News | Feeds | Sage tracker — horizontal scrollable
- VWAP indicator badge in teal/cyan
- Chart: Dark background, teal/cyan line chart with dotted grid
- Timeframe pills: 2SH, 5D (active/filled), 1M, 3M, 6M, 1Y — pill selector
- Order Book section: "Level 1" dropdown, Bid/Ask columns with green/red prices
- Bottom: Two buttons — "Trade" (filled dark teal) and "Options" (outline) — side by side

### News Screen (Right)
- "News" header with filter icon
- Tab bar: Top News | United States | China Concept | Global — horizontal scroll
- Featured news card: Large image, headline overlay
- News list items: Small thumbnail, headline, source + time, related ticker badges (green/red)
- Bottom tab bar same as portfolio screen

### Key Treva-Specific Patterns for AGRX
- The blue atmospheric glow is concentrated at the TOP of the portfolio screen, behind the hero balance
- Stock cards use a subtle gradient from dark to slightly lighter
- The timeframe selector uses pill/capsule shapes with a filled active state
- Order book uses color-coded bid/ask (green bids, red asks)
- The "Trade" and "Options" buttons at bottom use a filled + outline pair pattern
- Tab bars within screens (Chart/Options/News) use an underline or pill active indicator
- The overall color temperature is COOL — no warm tones anywhere
