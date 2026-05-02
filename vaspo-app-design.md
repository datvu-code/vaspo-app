# Vaspo App Design System

## 1. Visual Theme & Atmosphere

Vaspo is a photography-forward badminton court marketplace that feels like browsing a sports lifestyle magazine — every card invites you to step onto a court. The design operates on a foundation of pure white (`#ffffff`) with **Court Green** (`#00b96b`) — a fresh, energetic emerald — serving as the singular brand accent. The result is a clean, airy canvas where court photography, amenity icons, and the green CTA button are the only sources of color.

The typography uses **Inter** — a clean, geometric sans-serif with humanist warmth, suitable for a modern Vietnamese sports marketplace. The font operates in a tight weight range: 500 (medium) for most UI, 600 (semibold) for emphasis, and 700 (bold) for primary headings. Slight negative letter-spacing (-0.18px to -0.44px) on headings creates a focused, athletic reading experience.

What distinguishes Vaspo is its activity-first photography approach. Court cards lead with immersive photos of facilities — lighting quality, floor type, and court markings visible at a glance. Combined with generous border-radius (8px–32px), circular navigation controls (50%), and a filter pill bar with horizontal scrolling, the interface feels tactical and easy to scan.

**Key Characteristics:**
- Pure white canvas with Court Green (`#00b96b`) as singular brand accent
- Inter — a clean geometric sans-serif with warm readability
- Palette-based token system (`--palette-*`) for systematic color management
- Three-layer card shadows: border ring + soft blur + stronger blur
- Generous border-radius: 8px buttons, 14px badges, 20px cards, 32px large elements
- Circular navigation controls (50% radius)
- Photography-first court cards — facility images are the hero content
- Near-black text (`#222222`) — warm, not cold
- Deep Forest (`#004d2e`) and Court Gold (`#c8860a`) for premium tiers

## 2. Color Palette & Roles

### Primary Brand
- **Court Green** (`#00b96b`): `--palette-bg-primary-core`, primary CTA, brand accent, active states
- **Deep Court** (`#009454`): `--palette-bg-tertiary-core`, pressed/dark variant of brand green
- **Error Red** (`#c13515`): `--palette-text-primary-error`, error text on light
- **Error Dark** (`#b32505`): `--palette-text-secondary-error-hover`, error hover

### Premium Tiers
- **Deep Forest** (`#004d2e`): `--palette-bg-primary-premium`, Vaspo Premium tier branding
- **Court Gold** (`#c8860a`): `--palette-bg-primary-elite`, Vaspo Elite tier branding

### Text Scale
- **Near Black** (`#222222`): `--palette-text-primary`, primary text — warm, not cold
- **Focused Gray** (`#3f3f3f`): `--palette-text-focused`, focused state text
- **Secondary Gray** (`#6a6a6a`): Secondary text, descriptions, amenity labels
- **Disabled** (`rgba(0,0,0,0.24)`): `--palette-text-material-disabled`, disabled state
- **Link Disabled** (`#929292`): `--palette-text-link-disabled`, disabled links

### Interactive
- **Info Blue** (`#428bff`): `--palette-text-legal`, info links, legal, Zalo integration hints
- **Border Gray** (`#c1c1c1`): Border color for cards and dividers
- **Light Surface** (`#f2f2f2`): Circular navigation buttons, secondary surfaces
- **Court Green Tint** (`#e6f7f0`): `--palette-bg-primary-tint`, light background for active states, badges

### Surface & Shadows
- **Pure White** (`#ffffff`): Page background, card surfaces
- **Card Shadow** (`rgba(0,0,0,0.02) 0px 0px 0px 1px, rgba(0,0,0,0.04) 0px 2px 6px, rgba(0,0,0,0.1) 0px 4px 8px`): Three-layer warm lift
- **Hover Shadow** (`rgba(0,0,0,0.08) 0px 4px 12px`): Button hover elevation
- **Green Glow** (`rgba(0,185,107,0.15) 0px 4px 16px`): CTA button hover glow

## 3. Typography Rules

### Font Family
- **Primary**: `Inter`, fallbacks: `-apple-system, BlinkMacSystemFont, system-ui, Roboto, Helvetica Neue, sans-serif`
- **OpenType Features**: `"ss01"` (stylistic set 1) on specific UI elements for cleaner numerals (useful for prices and ratings)

### Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing | Notes |
|------|------|------|--------|-------------|----------------|-------|
| Section Heading | Inter | 28px (1.75rem) | 700 | 1.43 | normal | Primary headings |
| Card Heading | Inter | 22px (1.38rem) | 600 | 1.18 (tight) | -0.44px | Court name titles |
| Card Heading Medium | Inter | 22px (1.38rem) | 500 | 1.18 (tight) | -0.44px | Lighter variant |
| Sub-heading | Inter | 21px (1.31rem) | 700 | 1.43 | normal | Bold sub-headings |
| Feature Title | Inter | 20px (1.25rem) | 600 | 1.20 (tight) | -0.18px | Amenity / feature headings |
| UI Medium | Inter | 16px (1.00rem) | 500 | 1.25 (tight) | normal | Nav, emphasized text |
| UI Semibold | Inter | 16px (1.00rem) | 600 | 1.25 (tight) | normal | Strong emphasis |
| Button | Inter | 16px (1.00rem) | 500 | 1.25 (tight) | normal | Button labels |
| Body / Link | Inter | 14px (0.88rem) | 400 | 1.43 | normal | Standard body |
| Body Medium | Inter | 14px (0.88rem) | 500 | 1.29 (tight) | normal | Medium body |
| Price | Inter | 14px (0.88rem) | 600 | 1.43 | normal | `"ss01"` feature for clean numerals |
| Small | Inter | 13px (0.81rem) | 400 | 1.23 (tight) | normal | Descriptions, amenity icons |
| Tag | Inter | 12px (0.75rem) | 400–700 | 1.33 | normal | Tags, district labels, prices |
| Badge | Inter | 11px (0.69rem) | 600 | 1.18 (tight) | normal | Availability badges, status |
| Micro Uppercase | Inter | 8px (0.50rem) | 700 | 1.25 (tight) | 0.32px | `text-transform: uppercase` |

### Principles
- **Warm weight range**: 500–700 dominate. No weight 300 or 400 for headings — Vaspo's type is always at least medium weight, creating a confident, sporty voice.
- **Negative tracking on headings**: -0.18px to -0.44px letter-spacing on display headings creates a focused, athletic heading rather than a loose, casual one.
- **Numeric clarity**: `"ss01"` OpenType feature on price elements keeps VND amounts clean and scannable — pricing is a primary decision factor for players.
- **Vietnamese text**: Inter handles diacritics and tone marks in Vietnamese exceptionally well at all sizes; always verify legibility of multi-mark characters (e.g., `ặ`, `ổ`) at small sizes.

## 4. Component Stylings

### Buttons

**Primary (Book Court)**
- Background: `#00b96b` (Court Green)
- Text: `#ffffff`
- Padding: 0px 24px
- Height: 48px
- Radius: 8px
- Hover: `#009454` (Deep Court) + `rgba(0,185,107,0.15) 0px 4px 16px` green glow
- Focus: `0 0 0 2px #00b96b` ring + scale(0.96)
- Active: scale(0.92)

**Secondary Dark (Owner Actions)**
- Background: `#222222` (near-black)
- Text: `#ffffff`
- Padding: 0px 24px
- Radius: 8px
- Hover: `#009454` accent transition

**Ghost / Outline**
- Background: transparent
- Border: 1px solid `#c1c1c1`
- Text: `#222222`
- Hover: border `#00b96b`, text `#009454`

**Circular Nav**
- Background: `#f2f2f2`
- Text: `#222222`
- Radius: 50% (circle)
- Hover: shadow `rgba(0,0,0,0.08) 0px 4px 12px`
- Active: 4px white border ring + focus shadow
- Focus: scale(0.92) shrink animation

### Cards & Containers
- Background: `#ffffff`
- Radius: 14px (badges), 20px (cards/buttons), 32px (large)
- Shadow: `rgba(0,0,0,0.02) 0px 0px 0px 1px, rgba(0,0,0,0.04) 0px 2px 6px, rgba(0,0,0,0.1) 0px 4px 8px` (three-layer)
- Court cards: full-width photography on top (16:10 ratio), details below
- Carousel controls: circular 50% buttons
- Availability status badge: green tint (`#e6f7f0`) background, `#00b96b` text/border

### Inputs & Search
- Search: `#222222` text
- Focus: `#e6f7f0` background tint + `0 0 0 2px #00b96b` ring
- Radius: 32px for search container (pill), 8px for standard inputs
- Search icon button: `#00b96b` background, 50% radius, white icon

### Amenity Badges
- Background: `#f2f2f2` (default) / `#e6f7f0` (highlighted)
- Text: `#222222` / `#00b96b` (highlighted)
- Radius: 14px
- Font: 12px Inter weight 600
- Icons: Lucide icons at 14px, same color as text

### Navigation
- White sticky header with search bar centered
- Vaspo logo (Court Green mark + near-black wordmark) left-aligned
- District/area filter pills: horizontal scroll below search
- Circular nav controls for court photo carousel
- "Đăng ký sân" (List your court) text link, avatar/menu right-aligned

### Image Treatment
- Court photography fills card top with generous height
- Image carousel with dot indicators
- Bookmark/save icon overlay on images (white with shadow outline)
- 8px–14px radius on contained images
- Amenity icons overlaid bottom-left (AC, LED, parking, etc.)

### Status & Availability
- **Available**: `#00b96b` dot / badge background `#e6f7f0`
- **Partially booked**: `#c8860a` dot / badge background `#fef3cd`
- **Fully booked**: `#c13515` dot / badge background `#fde8e2`
- **Closed**: `rgba(0,0,0,0.24)` / `#f2f2f2`

## 5. Layout Principles

### Spacing System
- Base unit: 8px
- Scale: 2px, 3px, 4px, 6px, 8px, 10px, 11px, 12px, 15px, 16px, 22px, 24px, 32px

### Grid & Container
- Full-width header with centered search
- District/filter pill bar: horizontal scrollable row
- Court listing grid: responsive multi-column (3–5 columns on desktop)
- Full-width footer with link columns (Vietnamese: Chính sách, Hỗ trợ, etc.)
- Owner dashboard: sidebar layout with data tables and booking lists

### Whitespace Philosophy
- **Sports-magazine spacing**: Generous vertical padding between sections creates a deliberate browsing pace — you're scanning options before committing to a court.
- **Photography density**: Court cards are packed moderately tight, but each image is large enough to assess facility quality at a glance.
- **Search bar prominence**: The search bar (location + date + time) gets maximum vertical space in the header — finding a court near you is the primary action.
- **Dashboard density**: Owner dashboard uses tighter spacing — data-dense tables with 16px rows, less whitespace than the player-facing marketplace.

### Border Radius Scale
- Subtle (4px): Small inline links, table cells
- Standard (8px): Buttons, form inputs, tabs, search elements
- Badge (14px): Status badges, amenity labels, availability pills
- Card (20px): Court cards, feature cards, large buttons
- Large (32px): Search bar container, hero elements, modal overlays
- Circle (50%): Nav controls, avatars, user profile icons

## 6. Depth & Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| Flat (Level 0) | No shadow | Page background, text blocks, dashboard rows |
| Card (Level 1) | `rgba(0,0,0,0.02) 0px 0px 0px 1px, rgba(0,0,0,0.04) 0px 2px 6px, rgba(0,0,0,0.1) 0px 4px 8px` | Court cards, search bar |
| Hover (Level 2) | `rgba(0,0,0,0.08) 0px 4px 12px` | Button hover, interactive lift |
| Active Focus (Level 3) | `rgb(255,255,255) 0px 0px 0px 4px` + focus ring | Active/focused elements |
| Green Glow (CTA) | `rgba(0,185,107,0.15) 0px 4px 16px` | Primary CTA hover — Court Green ambient lift |

**Shadow Philosophy**: The three-layer card shadow creates a warm, natural lift. Layer 1 (`0px 0px 0px 1px` at 0.02 opacity) is an ultra-subtle border. Layer 2 (`0px 2px 6px` at 0.04) provides soft ambient shadow. Layer 3 (`0px 4px 8px` at 0.1) adds the primary lift. The green glow on CTA buttons adds a sport-energy feel without being loud.

## 7. Do's and Don'ts

### Do
- Use `#222222` (warm near-black) for text — never pure `#000000`
- Apply Court Green (`#00b96b`) only for primary CTAs and brand moments — it's the singular accent
- Use Inter at weight 500–700 — the confident weight range is intentional
- Apply the three-layer card shadow for all elevated surfaces
- Use generous border-radius: 8px for buttons, 20px for cards, 50% for controls
- Use court photography as the primary visual content — facilities are image-first
- Apply negative letter-spacing (-0.18px to -0.44px) on headings
- Use circular (50%) buttons for carousel/navigation controls
- Use `#e6f7f0` (Court Green tint) for active states and availability badges
- Use status color system (green/amber/red) consistently across booking states

### Don't
- Don't use pure black (`#000000`) for text — always `#222222` (warm)
- Don't apply Court Green to backgrounds or large surfaces — it's an accent only
- Don't use thin font weights (300, 400) for headings — 500 minimum
- Don't use heavy shadows (>0.1 opacity as primary layer) — keep them warm and graduated
- Don't use sharp corners (0–4px) on cards — the generous rounding (20px+) is core
- Don't introduce additional brand colors beyond the Court Green/Deep Forest/Court Gold system
- Don't override the palette token system — use `--palette-*` variables consistently
- Don't saturate the UI with green — white canvas must dominate, green marks only moments of action

## 8. Responsive Behavior

### Breakpoints
| Name | Width | Key Changes |
|------|-------|-------------|
| Mobile Small | <375px | Single column, compact search, stacked filters |
| Mobile | 375–550px | Standard mobile court listing grid |
| Tablet Small | 550–744px | 2-column court listings |
| Tablet | 744–950px | Search bar expansion, map toggle visible |
| Desktop Small | 950–1128px | 3-column listings, sidebar filters |
| Desktop | 1128–1440px | 4-column grid, full header with district pills |
| Large Desktop | 1440–1920px | 5-column grid |
| Ultra-wide | >1920px | Maximum grid width, centered container |

### Touch Targets
- Circular nav buttons: adequate 50% radius sizing (min 44px)
- Court cards: full-card tap target on mobile
- Search bar: prominently sized for thumb interaction, time picker friendly
- Filter pills: horizontally scrollable with generous padding (16px h, 12px v)
- Booking CTA: full-width on mobile (bottom fixed bar)

### Collapsing Strategy
- Court grid: 5 → 4 → 3 → 2 → 1 columns
- Search: expanded bar (location + date + time) → compact bar → overlay
- Filter pills: horizontal scroll at all sizes
- Navigation: full header → mobile simplified (logo + search icon + menu)
- Map: side panel → overlay/toggle (district view)
- Owner dashboard: sidebar → bottom tab bar on mobile

### Image Behavior
- Court photos: carousel with swipe on mobile
- Responsive image sizing with 16:10 aspect ratio maintained
- Bookmark overlay positioned consistently across sizes
- Image quality adjusts based on viewport

## 9. Vaspo-Specific Patterns

### Pricing Display
- Format: `XXX.000đ / giờ` (Vietnamese Dong per hour)
- Font: 14px Inter weight 600, `"ss01"` feature for clean numerals
- Color: `#222222`
- Strikethrough: `#929292` for original price when discounted

### District & Location Labels
- Format: Quận [number] or Quận [name], TP. HCM
- Style: 13px Inter weight 400, `#6a6a6a`
- Map pin icon: 12px Lucide `MapPin`, same color

### Amenity Icons
| Amenity | Lucide Icon | Label (VI) |
|---------|-------------|-----------|
| Air conditioning | `Wind` | Máy lạnh |
| LED lighting | `Zap` | Đèn LED |
| Wood flooring | `LayoutGrid` | Sàn gỗ |
| Free parking | `ParkingSquare` | Đỗ xe miễn phí |
| Café on-site | `Coffee` | Căn tin |
| Locker rooms | `Lock` | Phòng thay đồ |
| Equipment rental | `ShoppingBag` | Cho thuê vợt |

### Booking Status Flow
- **Chờ xác nhận** (Pending): amber badge `#c8860a` / `#fef3cd`
- **Đã xác nhận** (Confirmed): green badge `#00b96b` / `#e6f7f0`
- **Đã hoàn thành** (Completed): gray badge `#6a6a6a` / `#f2f2f2`
- **Đã hủy** (Cancelled): red badge `#c13515` / `#fde8e2`

### Zalo Integration Touch Points
- Info Blue (`#428bff`) for Zalo contact links
- Zalo icon (custom SVG) at 20px alongside owner contact info
- "Liên hệ qua Zalo" label: 14px Inter weight 500

## 10. Agent Prompt Guide

### Quick Color Reference
- Background: Pure White (`#ffffff`)
- Text: Near Black (`#222222`)
- Brand accent: Court Green (`#00b96b`)
- Deep accent: Deep Court (`#009454`)
- Green tint: `#e6f7f0`
- Secondary text: `#6a6a6a`
- Disabled: `rgba(0,0,0,0.24)`
- Card border: `rgba(0,0,0,0.02) 0px 0px 0px 1px`
- Card shadow: full three-layer stack
- Button surface: `#f2f2f2`

### Example Component Prompts
- "Create a court listing card: white background, 20px radius. Three-layer shadow: rgba(0,0,0,0.02) 0px 0px 0px 1px, rgba(0,0,0,0.04) 0px 2px 6px, rgba(0,0,0,0.1) 0px 4px 8px. Photo area on top (16:10 ratio), details below: 16px Inter weight 600 court name, 13px weight 400 district in #6a6a6a, 14px weight 600 price in #222222."
- "Design search bar: white background, full card shadow, 32px radius on container. Location + date + time fields. Green search button (#00b96b, 50% radius, white icon). Focus ring: 0 0 0 2px #00b96b."
- "Build filter pill bar: horizontal scrollable row. Each pill: 14px Inter weight 600, #222222 text, bottom border in #00b96b on active. Circular prev/next arrows (#f2f2f2 bg, 50% radius)."
- "Create a Book Court CTA button: #00b96b background, white text, 8px radius, 16px Inter weight 500, 0px 24px padding. Hover: #009454 + rgba(0,185,107,0.15) 0px 4px 16px glow."
- "Design an availability badge: #e6f7f0 background, #00b96b text and border-left (3px), 14px radius, 11px Inter weight 600 uppercase."
- "Create a booking status row: white row, 1px #c1c1c1 bottom border. Status dot (8px circle), court name in #222222 weight 600, date/time in #6a6a6a weight 400, price right-aligned in #222222 weight 600."

### Iteration Guide
1. Start with white — court photography provides all the visual energy
2. Court Green (#00b96b) is the singular accent — use only for CTAs and active states
3. Near-black (#222222) for all text — the warmth matters in Vietnamese UI
4. Three-layer shadows create natural, warm lift — always use all three layers
5. Generous radius: 8px buttons, 20px cards, 50% controls
6. Inter at 500–700 weight — no thin weights for any heading or label
7. Photography is hero — every court card is facility-image-first
8. Status colors (green/amber/red) are the only other color system — use consistently
