# DESIGN_TOKENS.md

## Purpose
Provide a concrete, implementation-ready design token system for Procitec.io.

Use these tokens consistently across all components.
Do NOT introduce arbitrary values outside this system.

---

## Color Tokens

### Page colors

| Scope | Primary fill at rest | Label on primary fill |
| --- | --- | --- |
| Home, About and Contact, plus header and footer branding | `#8B3DFF` | White |
| EAM, including pricing contact actions | `#1A73E8` | White |
| EMS | `#BD0084` | White |
| FSM, including pricing contact actions | `#0F6B6F` | White |
| DashFlow | `#0076A8` | White |
| Default unthemed pages | Slate `#475569` | White |

On EAM, EMS, FSM and DashFlow overview, detail and pricing pages, use `#43464C` for headings, semibold figure and table captions, semibold definition terms and resting disclosure labels on light surfaces. Use white titles on dark sections. The EAM title-surface token stays white on topic and content sections. Disclosure text turns `#E1511B` on hover and keyboard focus. Their triangles and content icons use the product color. Apply brand and application colors at full opacity. Body copy uses neutral ink. Diagrams retain their status colors.

Overview heroes use the shared `bg-surface` color `#F8FAFC`. Their short labels and the app names in the mobile menu toggles use the application color. On these surfaces EAM uses `#1769D4` for small labels. EAM buttons, accents and content section titles use `#1A73E8`.

The EAM at a glance grid aligns with the walkthrough’s page gutters and desktop columns. Its compact cards have light borders and left-aligned content, with EAM blue `#1A73E8` icons, `#0D0D0D` feature titles and `#5D5D5D` feature descriptions. Its title and heading follow the [shared section style for applications](UI_STANDARDIZATION_SYSTEM.md#shared-section-style-for-applications).

In EAM and FSM pricing headlines, use the product color for the daily amount, including the rupee symbol. The surrounding headline text uses `#43464C`.

On the Applications directory (`/apps/`), use dark slate for headlines (`text-text-primary`, `#0F172A`). The “Applications” label above the product cards uses directory green (`text-directory-title`, `#287500`). Use each product’s theme on its hero workflow summary and directory card, including the card’s actions. Summary and card top borders and primary button fills use the product’s primary color. The “Features & Benefits” heading uses 1rem semibold type (`text-base font-semibold`) and the same text color as the product name (`text-primary-ink`).

Use `--color-corporate-base` (`#8B3DFF`) for brand purple and `--color-accent-base` (`#E1511B`) for orange graphics, borders, interaction indicators, charts and animations. Standalone SVGs use the same hex values. Apply both colors at full opacity and switch them immediately on entry and exit. Use these exact values for intentional brand elements in graphics. Avoid shade variants, blends and fades of either color.

Ordinary text links use dark ink on light surfaces and white on dark ink surfaces at rest. Follow the shared text control states for links and disclosures. On product pages, action buttons use solid green `#287500` with white text and icons on hover and keyboard focus. Keep the offset keyboard outline. Elsewhere, filled buttons retain their fill and label color, and secondary and ghost buttons use a neutral interaction surface. [Shared text control states](UI_STANDARDIZATION_SYSTEM.md#text-control-states)

### Neutrals
--color-background: #ffffff;
--color-surface: #f8fafc;
--color-muted-surface: #f1f5f9;

--color-text-primary: #0f172a;
--color-text-secondary: #475569;
--color-text-muted: #64748b;

--color-border: #e2e8f0;
--color-border-strong: #cbd5f5;

### EngHub and its subpages

Preserve the existing colors throughout `/enghub/` on desktop and mobile. The resource palette covers the EngHub landing page, the Guides directory, articles, category and subcategory listings, original tag listings, the Tools directory, individual calculators, and the Insights and Resources landing pages. Engineering article previews also use this palette.

| Role | Color |
| --- | --- |
| Page, section, article and card titles | `#43464C` |
| Summaries, Tags, Categories, captions and helper text | `#70757A` |
| Article body, tables, worked examples, calculator inputs and results | `#212121` |
| Page background, cards and input fields | `#FFFFFF` |
| Calculator panels, table headers and callout surfaces | `#FDFDFD` |
| Muted surfaces and tag badges | `#FCFCFC` |
| Standard dividers and borders | `#DEDEDE` |
| Strong borders, including input borders | `#B4B4B4` |
| Text links and disclosure labels on hover or keyboard focus | `#E1511B` |
| Keyboard-focus outline | `#43464C` |

The shared layout scopes the resource colors to the main content through `data-resource-theme`. The favicon uses the monochrome mark. The header and footer retain their shared branding and navigation states. The EngHub menu panel uses `#FCFCFC` for its background, `#0D0D0D` for labels, `#5D5D5D` for icons and descriptions, and `#E2E2E2` for dividers. The current submenu label uses navigation green `#287500`.

EngHub directory cards use an orange border on hover and keyboard focus. Their titles, icons and descriptions keep their resting colors. EngHub charts use orange for the measured data and neutral ink for limit markers, labels and grid lines. Vector figure boxes use an orange hover border. Calculator launch buttons use the shared secondary button treatment. Keep backgrounds behind small secondary text at least as light as `#FCFCFC`. The resource interaction styles are defined in [resources.css](src/styles/resources.css).

#### Guides and Tools

The Guides home clouds scale by article count from 0.875rem to a maximum of 1.75rem. Equal counts use the same font size. Cloud links use `#E1511B` text on hover and keyboard focus. Use compact rows on desktop and a 44px minimum touch height for Categories and for Tags on larger touchscreens.

Below 40rem, use Tag links at least 2.75rem wide and 2rem high. Allow rows to grow with larger text. Size Tag labels relative to the most-used Tag and give more frequent Tags heavier type. Show the parenthesized article counts in regular 0.75rem type. Keep the full alphabetical list visible.

### Navigation

The header logo icon and wordmark and the footer logo icon use brand purple at rest. Hovering or keyboard-focusing either logo link changes its mark to `#E1511B` and, in the header, its wordmark as well. The footer company heading uses the same purple at rest and orange on pointer hover. [Shared header and footer](UI_STANDARDIZATION_SYSTEM.md#shared-header-and-footer)

Desktop and mobile menu links use slate labels at rest and green `#287500` for the current page or section. Menu links and in-page product section indexes use `#E1511B` text on hover and keyboard focus. Menu controls retain their neutral hover surfaces and visible keyboard focus indicators. Descriptions keep their secondary text color.

The EAM, EMS, FSM and DashFlow secondary menus use `text-product-navigation-active` (`#287500`) for the current page or section and its name in the compact toggle.

---

## Typography Tokens

--font-family-base: ui-sans-serif, system-ui, -apple-system, sans-serif;

--font-size-xs: 12px;
--font-size-sm: 14px;
--font-size-md: 16px;
--font-size-lg: 18px;
--font-size-xl: 20px;
--font-size-2xl: 24px;
--font-size-3xl: 30px;
--font-size-4xl: 36px;
--font-size-5xl: 48px;

--line-height-tight: 1.2;
--line-height-normal: 1.5;
--line-height-relaxed: 1.7;

--font-weight-normal: 400;
--font-weight-medium: 500;
--font-weight-semibold: 600;
--font-weight-bold: 700;

---

## Spacing Tokens

--space-1: 4px;
--space-2: 8px;
--space-3: 12px;
--space-4: 16px;
--space-5: 20px;
--space-6: 24px;
--space-8: 32px;
--space-10: 40px;
--space-12: 48px;
--space-16: 64px;
--space-20: 80px;

---

## Radius Tokens

--radius-sm: 6px;
--radius-md: 10px;
--radius-lg: 16px;

---

## Shadow Tokens

--shadow-soft: 0 1px 3px rgba(0,0,0,0.06);
--shadow-medium: 0 4px 10px rgba(0,0,0,0.08);
--shadow-elevated: 0 10px 25px rgba(0,0,0,0.12);

---

## Button Tokens

### Sizes
--button-height-sm: 32px;
--button-height-md: 40px;
--button-height-lg: 48px;

--button-padding-x: 16px;

### Variants

Primary:
- background: var(--color-primary)
- color: var(--color-primary-foreground)

Secondary:
- background: transparent
- border: 1px solid var(--color-border)

---

## Container Tokens

--container-sm: 640px;
--container-md: 768px;
--container-lg: 1024px;
--container-xl: 1280px;

---

## Z-index Tokens

--z-header: 50;
--z-modal: 100;
--z-dropdown: 60;

---

## Motion Tokens

--transition-fast: 150ms ease;
--transition-normal: 250ms ease;

---

## Implementation Rules

- Map these tokens into Tailwind config (theme.extend)
- Or use CSS variables in globals.css
- Do NOT hardcode values in components
- Always use tokens

---

## Final Principle

Tokens = consistency

If tokens are followed strictly:
- UI becomes predictable
- Design becomes scalable
- Codex output becomes clean
