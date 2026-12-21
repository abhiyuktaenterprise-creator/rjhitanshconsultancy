# RJHITANSH Design System — Aura-Inspired Corporate Specification

> Single source of truth for visual tokens, typography, spacing, layout rhythm, accessibility, motion, and brand-compliance rules across `rjhitaansh-theme`, `rjhitaansh-core`, and the standalone preview.

---

## 1. Brand Essence & Aura Design Direction

- **Brand**: RJHITANSH CONSULTANCIES PRIVATE LIMITED (`CIN: U70200RJ2025PTC103187`)
- **Positioning**: *"Building Better Businesses. Connecting the Right People."*
- **Aesthetic**: **Minimalist Editorial Luxury** inspired by Aura design principles:
  - Precision `1px` architectural hairlines (`#E3E6E2` on light, `rgba(255,255,255,0.12)` on dark) instead of noisy drop shadows.
  - Structured flat bento grids with generous macro-whitespace and disciplined card alignment.
  - Progressive-blur sticky navigation bar (`backdrop-filter: blur(14px)` with subtle bottom border).
  - Fluid `clamp()` typography with tight display tracking and strict `16px+` mobile input font floor.
  - High-contrast Forest Green & Champagne Gold discipline—zero loud gradients, zero pill-badge soup, zero fake counters.
- **MOA & Content Integrity Rule**: Management Consultancy is the primary MOA object. HR & Recruitment Solutions, specific sub-services, industry categories, email/phone, leadership profiles, and Google Maps embeds remain editable and **unpublished / unverified by default** until confirmed by the business owner.

---

## 2. Colour Tokens

| Token | Hex | Usage | Verified Contrast |
|---|---|---|---|
| `--color-forest` | `#123B32` | Primary corporate anchor, primary buttons, dark CTA bands | `12.37:1` on `#FFFFFF` (AAA) |
| `--color-forest-deep` | `#0B2620` | Footer canvas, hover/active state | `15.9:1` with white text |
| `--color-forest-soft` | `#1B4D42` | Subtle dark-band hairline cards | — |
| `--color-gold` | `#B9A16B` | Decorative hairlines, corner marks, active icons, **text on dark green only** | `4.93:1` on `#123B32` (AA) |
| `--color-gold-metallic` | `#D7AD5E` | Matches logo swoosh highlight on dark surfaces | `5.91:1` on `#123B32` (AA) |
| `--color-gold-text` | `#856D38` | Accessible antique-gold eyebrow labels & links on `#FFFFFF` / `#F7F8F6` | `4.95:1` / `4.65:1` (AA) |
| `--color-white` | `#FFFFFF` | Primary canvas, bento cards, form surfaces | — |
| `--color-bg-light` | `#F7F8F6` | Alternating editorial section band | — |
| `--color-surface-subtle` | `#EFF2EE` | Input hover / subtle tint / table header | — |
| `--color-border` | `#E3E6E2` | Default 1px structural hairline | — |
| `--color-border-strong` | `#C7CDC5` | Hover/focus border accent | — |
| `--color-text` | `#1F2937` | Primary body copy | `14.68:1` on `#FFFFFF` (AAA) |
| `--color-text-muted` | `#4B5563` | Secondary descriptions & metadata | `7.56:1` on `#FFFFFF` (AAA) |
| `--color-text-subtle` | `#6B7280` | Captions / non-critical helper labels | `4.83:1` on `#FFFFFF` (AA) |
| `--color-success` | `#166534` | Confirmation state (`#ECFDF3` surface) | AA |
| `--color-error` | `#991B1B` | Validation error state (`#FEF2F2` surface) | AA |

---

## 3. Typography System

- **Headings**: `Manrope` (`500`, `600`, `700`) — geometric executive sans-serif, `-0.022em` display tracking.
- **Body / UI**: `Inter` (`400`, `500`, `600`) — crisp neutral legibility, tabular figures on metadata/dates (`font-variant-numeric: tabular-nums`).
- **Fluid Scale (`clamp()`)**:
  - `--text-hero`: `clamp(2.35rem, 4.4vw, 3.65rem)` · line-height `1.08` · tracking `-0.028em`
  - `--text-h1`: `clamp(2rem, 3.2vw, 2.85rem)` · line-height `1.14` · tracking `-0.024em`
  - `--text-h2`: `clamp(1.625rem, 2.5vw, 2.25rem)` · line-height `1.18` · tracking `-0.02em`
  - `--text-h3`: `clamp(1.1875rem, 1.4vw, 1.375rem)` · line-height `1.28` · tracking `-0.012em`
  - `--text-lead`: `clamp(1.0625rem, 1.2vw, 1.1875rem)` · line-height `1.62`
  - `--text-body`: `1rem` (`16px`) · line-height `1.65` · max measure `68ch`
  - `--text-sm`: `0.875rem` (`14px`) · line-height `1.55`
  - `--text-eyebrow`: `0.75rem` (`12px`) · uppercase · tracking `0.14em` · weight `600`
- **Mobile Input Floor**: All `<input>`, `<select>`, and `<textarea>` elements use `font-size: 1rem` (`16px`) minimum to prevent iOS auto-zoom.

---

## 4. Spacing, Grid & Radius

- **Base unit**: `4px` / `8px` modular rhythm (`--space-1: 4px`, `--space-2: 8px`, `--space-3: 12px`, `--space-4: 16px`, `--space-6: 24px`, `--space-8: 32px`, `--space-10: 40px`, `--space-12: 48px`, `--space-16: 64px`, `--space-20: 80px`, `--space-24: 96px`).
- **Containers**:
  - Wide editorial container: `1240px` (`padding-inline: clamp(1.25rem, 4vw, 2.5rem)`)
  - Reading / legal container: `780px`
- **Radii**:
  - Buttons & inputs: `4px`
  - Cards & bento panels: `8px`
  - Eyebrow index markers: `2px` hairline / dot (avoid loud pill clutter)
- **Elevation**:
  - Default cards: `0 0 0 1px var(--color-border)` (crisp hairline border, flat surface)
  - Hover state: `border-color: var(--color-border-strong)` + `box-shadow: 0 14px 36px rgba(18, 59, 50, 0.06)`
  - Sticky header (scrolled): `background: rgba(255, 255, 255, 0.90); backdrop-filter: blur(14px);`

---

## 5. Logo Derivatives & Placement Rules

Original untouched source: `RJHITANSH Growth Consultancy Logo.png` (`1536 × 1024 px`).

| Asset | File | Use |
|---|---|---|
| Horizontal Header | `logo-header.webp` / `.png` | Sticky top bar on `#FFFFFF` (`height: 44px–48px`) |
| Full Stacked | `logo-full.webp` / `.png` | About corporate profile card / brand documents |
| Reversed Stacked | `logo-light.webp` / `.png` | Deep Forest Green footer (`#0B2620`) |
| Reversed Horizontal | `logo-header-light.webp` / `.png` | Dark hero / compact dark headers |
| App & Site Icons | `favicon-32.png`, `favicon-64.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` | Browser tab & mobile home screen |

---

## 6. Motion & Accessibility

- Subtle progressive scroll reveal: `opacity: 0 → 1`, `translateY(14px → 0)`, `0.5s cubic-bezier(0.22, 1, 0.36, 1)`.
- Respects `@media (prefers-reduced-motion: reduce)` by disabling transforms/transitions immediately.
- Visible `2px solid var(--color-gold)` `:focus-visible` outlines on every interactive element.
- Semantic HTML5 landmarks (`header`, `nav`, `main`, `section`, `article`, `footer`) + skip-to-content link.
- Keyboard-accessible Services dropdown (`aria-expanded`, `Escape` closes) and mobile slide drawer with focus return.
