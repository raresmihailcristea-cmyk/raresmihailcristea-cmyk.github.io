# NativeCraft Apps — Design System Specification (`DESIGN.md`)

> **Design Read:** *Reading this as: flagship multi-product independent software studio website (`nativecraftapps.com`) for Apple, Windows, and Android power users, creatives, and professionals, with a calm, tactile, architectural-craft language, leaning toward **Swiss Architectural Craft — Dual-Register Warm Alabaster & Obsidian Graphite with Calibrated Deep Petrol Slate (`#165B68`)**.*

## 0. Studio Identity & Three Taste Dials

| Parameter | Value | Rationale |
| :--- | :--- | :--- |
| **Brand Name** | **NativeCraft Apps** | Independent software studio by Rareș-Mihail Cristea (`nativecraftapps.com`) |
| **Core Promise** | *Native software crafted for speed, calm, and total privacy.* | Unifies utilities, security, creative 3D, and local AI products under one high-trust architectural gallery |
| **DESIGN_VARIANCE** | `7 / 10` | Asymmetric 60/40 hero & flagship bento + structured 2-column gallery catalog (confident editorial tension, zero chaos) |
| **MOTION_INTENSITY** | `5 / 10` | Emil Kowalski tactile craft: fast composite-only micro-interactions (`160–240ms`), instant `0ms` filter switches, zero scroll-jacking |
| **VISUAL_DENSITY** | `4 / 10` | Airy museum-gallery pacing so 11+ diverse apps breathe cleanly and scale effortlessly to 25+ apps |
| **Default Register** | **Light Mode Editorial (`#F4F6F5`) + Auto/Manual Dark Mode Toggle (`#0D1217`)** | Confirmed flagship studio register (calm authority, zero visual fatigue, instant theme toggle) |
| **Locked Stack** | **Astro** (static output via GitHub Actions → GitHub Pages `nativecraftapps.com`) | Zero-JS-by-default speed, 100/100 Lighthouse, TypeScript/JSON catalog ready for 25+ apps, preserves all `/<app>/` sub-sites with HTTPS & 301 redirects |
| **Official Brand Mark** | **Silicon Prism Forge (`1B · Petrol & Warm Forge Amber`)** | Anodized Deep Petrol squircle (`#1B616E → #0E3640 → #071A21`) with Warm Alabaster top facet (`#FFFDF9`), Brushed Cool Titanium left facet (`#859FA9 → #4A6672`), Petrol Glass right facet (`#66CCD9 → #124E5B`), and Molten Forge Amber core (`#FFF1C9 → #F5A448 → #C84B2E`). Master assets in `public/brand/` and `public/favicon.svg`. |

---

## 1. Visual Theme & Atmosphere

**NativeCraft Apps** operates like a **sunlit Swiss hardware gallery** (in the spirit of *Panic Inc.*, *Linear*, *Raycast*, and *Teenage Engineering*):
- **Quiet architectural chrome, vivid product exhibits:** Because the portfolio spans zero-knowledge security (`VaultGenie`, `QVeil`), Romanian criminal defense AI (`LexPenal Copilot`), high-speed system utilities (`UnaCleaner`, `Uniloops`, `Extractr`, `Kip`, `DeskStacks`, `NotchPilot`), 3D mockup studios (`Polishr`), and playful 3D companions (`Petto Companion` & `Petto Stickers`), the studio shell stays strictly calm, neutral, and monochromatic-plus-one-accent. Each app's real icon and live screenshot/video carries its own color inside a quiet recessed stage.
- **No pure black, no neon gradients, no "AI purple":** Light mode sits on warm architectural alabaster (`#F4F6F5`), while Dark mode sits on deep obsidian slate (`#0D1217`), never `#000000`.
- **Subtle architectural surface texture:** Optional ultra-quiet radial dot matrix (`1px` dot every `24px`, `opacity: 0.045`, `pointer-events: none`) behind hero media stages only.

---

## 2. Color Palette & Semantic Roles (WCAG AA / APCA Verified)

### Light Mode (Default Editorial Register)
| Token | Hex | Role & Contrast |
| :--- | :--- | :--- |
| `--bg-canvas` | `#F4F6F5` | Root page canvas — cool warm-mist alabaster |
| `--bg-surface` | `#FFFFFF` | Floating primary cards, navigation bar, pricing table |
| `--bg-recessed` | `#E8ECEE` | Recessed media stages, filter pill tracks, icon wells, code tags |
| `--ink-primary` | `#0E151B` | Display headings, primary titles (`16.8:1` on `#FFFFFF`) |
| `--ink-secondary` | `#465865` | Body copy, subtitles, descriptions (`6.9:1` on `#FFFFFF`) |
| `--ink-tertiary` | `#637684` | Captions, metadata, footer micro-labels (`4.6:1` on `#FFFFFF`) |
| `--accent-primary` | `#165B68` | **Single Studio Accent** — Deep Petrol Slate (`7.4:1` white text on fill) |
| `--accent-primary-hover` | `#104752` | Pressed / hover state of primary CTA |
| `--accent-soft` | `rgba(22, 91, 104, 0.10)` | Active pill fills, FREE/Live badges, focus rings |
| `--hero-inverted-start` | `#0F3842` | Inverted Flagship Spotlight Bento Card gradient start |
| `--hero-inverted-end` | `#165B68` | Inverted Flagship Spotlight Bento Card gradient end |
| `--border-hairline` | `rgba(14, 21, 27, 0.08)` | 1px subtle card & table borders (never harsh `#ccc`) |
| `--status-live` | `#157A54` | "Live on App Store" / Verified dot & badge text (`5.2:1`) |
| `--status-free` | `#165B68` | "100% Free" badge |

### Dark Mode (`prefers-color-scheme: dark` + Manual Toggle)
| Token | Hex | Role & Contrast |
| :--- | :--- | :--- |
| `--bg-canvas` | `#0D1217` | Root dark canvas — deep obsidian graphite (never `#000000`) |
| `--bg-surface` | `#141C24` | Elevated studio cards & tables |
| `--bg-recessed` | `#1B2530` | Recessed media wells, filter tracks, tag chips |
| `--ink-primary` | `#F2F6F8` | Display headings & titles (`15.6:1` on `#141C24`) |
| `--ink-secondary` | `#9FB1BE` | Body copy & descriptions (`7.5:1` on `#141C24`) |
| `--ink-tertiary` | `#7D91A0` | Captions & secondary metadata (`4.9:1` on `#141C24`) |
| `--accent-primary` | `#6EC4D4` | Calibrated Light Petrol Cyan (`9.7:1` on `#141C24`; dark `#0B1318` text on filled button) |
| `--accent-primary-hover` | `#8CD4E2` | Hover state of dark primary CTA |
| `--accent-soft` | `rgba(110, 196, 212, 0.14)` | Soft dark pill surfaces |
| `--border-hairline` | `rgba(242, 246, 248, 0.09)` | Crisp semi-transparent hairline edges |
| `--status-live` | `#3BD095` | "Live on App Store" emerald indicator |

### Per-App Exhibit Accent Map (Used Strictly Inside Individual App Showcases & Subtle Exhibit Dots — Never Polluting Studio Chrome)
- **Petto Companion & Stickers:** Warm Coral `#D45B3E`
- **UnaCleaner:** Cyber Titanium Cyan `#1D9BF0`
- **VaultGenie:** Celtic Emerald `#1B8755`
- **Uniloops:** Precision Cobalt `#2563EB`
- **Kip:** Swiss Vermilion `#C83E2B`
- **Extractr:** Obsidian Teal `#14B8A6`
- **DeskStacks:** Calm Slate Blue `#3B82F6`
- **Polishr:** Studio Amber `#D97706`
- **QVeil:** Royal Post-Quantum Blue `#014AF1`
- **LexPenal Copilot:** Archival Burgundy `#8C2D3A`
- **NotchPilot:** Graphite Silver `#475569`

---

## 3. Typography Rules

- **Primary Display & UI Sans:** `Geist`, `-apple-system`, `BlinkMacSystemFont`, `"SF Pro Display"`, `system-ui`, `sans-serif` *(explicitly NO Inter)*
- **Technical Mono (eyebrows, prices, OS tags, SHA/version specs):** `JetBrains Mono`, `ui-monospace`, `"SF Mono"`, `monospace`
- **Tabular Figures:** Mandatory `font-variant-numeric: tabular-nums` on every price, app counter, trial duration, and metric.
- **Readable Measure:** Cap all narrative paragraphs and hero ledes at `max-width: 62ch`–`65ch`.

| Role | Size | Weight | Tracking | Line Height |
| :--- | :--- | :--- | :--- | :--- |
| `display-hero` | `clamp(34px, 4.8vw, 56px)` | `700` | `-0.03em` | `1.06` |
| `section-title` | `clamp(24px, 3vw, 34px)` | `700` | `-0.025em` | `1.15` |
| `card-title` | `20px` | `650` | `-0.015em` | `1.25` |
| `body-lede` | `17px–18px` | `400` | `-0.005em` | `1.55` |
| `body-default` | `15px` | `400` | `0` | `1.58` |
| `eyebrow-mono` | `11.5px` | `600` | `+0.08em` uppercase | `1.3` |
| `badge-pill` | `12px` | `600` | `+0.01em` | `1.2` |

---

## 4. Spacing, Shape & Elevation Tokens

- **Max Container Width:** `1160px` desktop (`padding-inline: 24px` desktop, `18px` mobile).
- **Spacing Scale:** `xs: 4px`, `sm: 8px`, `md: 16px`, `lg: 24px`, `xl: 40px`, `2xl: 72px`, `section: 96px` desktop / `64px` mobile.
- **Concentric Border Radii (Nested Rule: `inner = outer - padding`):**
  - Outer Bento / App Card: `20px` (`ROUND_TWENTY`)
  - Inner Recessed Preview Well / Screenshot Frame: `12px` (`ROUND_TWELVE`)
  - Primary CTA Buttons & Inputs: `12px` (`ROUND_TWELVE`), min-height `44px`
  - Status Badges, Category Filter Pills, OS Tags: `999px` (`ROUND_FULL`)
- **Surface Nesting Cap (Law of Common Region):** Strict max **2 surface levels** (`canvas → surface card → recessed well`).
- **Elevation (Light Mode):** Diffuse ambient shadow `0 1px 2px rgba(14, 21, 27, 0.04), 0 12px 28px rgba(14, 21, 27, 0.055)` + `1px solid var(--border-hairline)`.
- **Elevation (Dark Mode):** Zero heavy drop shadows; crisp `1px solid var(--border-hairline)` + subtle top inner highlight `inset 0 1px 0 rgba(255, 255, 255, 0.05)`.

---

## 5. Layout Principles & UX Laws Enforcement

1. **Asymmetric Hierarchy (No 3-Equal-Card Clones):**
   - Hero: **60/40 asymmetric split** on desktop (left: copy + single primary CTA; right: staggered hardware showcase collage).
   - Flagship Spotlight: **60/40 inverted-accent + white bento pair** (Von Restorff isolation: 1 focal inverted Petrol card per page).
   - Main App Catalog: **2-column editorial grid** on desktop (`1fr 1fr`, `20px` gap), collapsing cleanly to 1-column on mobile (`< 768px`) — scales cleanly from 11 apps today to 25+ apps tomorrow without breaking rhythm.
2. **Hick's Law & Miller's Law:**
   - Top navigation strictly `≤ 5` links (`Apps`, `Pricing`, `Philosophy`, `Support`, + `Explore Apps` CTA).
   - Catalog chunked into `5` clear semantic filter tabs (`All`, `Productivity`, `Security & Privacy`, `Creative & 3D`, `AI & Legal`) + instant OS filter (`All`, `Apple`, `Windows`, `Android`).
   - **One primary CTA per viewport/section.**
3. **Fitts's Law:**
   - All interactive controls `≥ 44×44px` on touch viewports (`≥ 36px` desktop pills, `≥ 44px` primary CTAs), entire card surface clickable (`<a>` block) where appropriate, `≥ 8px` gap between adjacent controls.
4. **Jakob's Law & Closure:**
   - Top-left logo always links to `/`, theme toggle top-right, clean alignment and whitespace instead of heavy nested borders ("no boxitis").

---

## 6. Motion & Interaction Tokens (`--motion-*`, Emil Kowalski Craft)

- `--motion-ease-out`: `cubic-bezier(0.23, 1, 0.32, 1)` (entrances, card hover lifts, modal reveals — **NEVER `ease-in`**)
- `--motion-ease-morph`: `cubic-bezier(0.77, 0, 0.175, 1)` (sliding filter pill indicator)
- `--motion-fast`: `150ms` (color, border, button press)
- `--motion-base`: `220ms` (card elevation, panel reveal)
- **Rules:**
  - Never write `transition: all` — animate strictly `transform`, `opacity`, `border-color`, `background-color`.
  - Tactile button press: `:active { transform: scale(0.97); }` with `transition: transform 160ms var(--motion-ease-out)`.
  - Touch hover gate: `@media (hover: hover) and (pointer: fine)` around every hover lift (`translateY(-2px)`).
  - Filter switching: instant `0ms` content swap (high-frequency interaction).
  - Reduced motion: `@media (prefers-reduced-motion: reduce)` replaces all spatial movement with subtle `150ms` opacity fade.

---

## 7. Anti-Patterns (Strictly Banned)

- NO AI-default neon purple/indigo gradients, glowing blurs, or gradient-clipped rainbow headings.
- NO pure `#000000` dark backgrounds or harsh `1px solid #ccc` borders.
- NO `Inter` font, NO stock clip-art, NO emoji-stuffed section headings, NO generic 3-column symmetric feature card rows.
- NO hype copy ("Revolutionary", "Supercharge", "Next-Gen AI Magic", "Coming Soon" promises on finished App Store pages).
- NO unverified fake download counts, fake testimonials, or dead 404 store buttons (apps still in Review link honestly to their live product detail page or Gumroad/TestFlight hub).
