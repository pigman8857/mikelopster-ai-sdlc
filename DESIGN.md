---
version: alpha
name: Farmart-Grocery
description: A bright, retail-first grocery storefront built on a white canvas, warm yellow calls to action and a coral-red promotional accent. Dense rows of small product cards sit between soft grey bands, set in the rounded Mulish sans at heavy weights. One card per row lifts on a soft shadow to reveal its buying controls, and corners stay tight so the page reads as practical shop fixtures rather than a soft app.

colors:
  primary: "#f8b42e"
  on-primary: "#23272b"
  accent: "#e8614d"
  on-accent: "#ffffff"
  ink: "#23272b"
  ink-hero: "#3c4750"
  ink-soft: "#5d646b"
  ink-hero-soft: "#66717b"
  muted: "#8b9096"
  link: "#3a9bd9"
  price: "#3f8f4f"
  canvas: "#ffffff"
  band: "#f3f4f5"
  tile: "#fafafa"
  cream: "#fdf5ea"
  hairline: "#eceef0"
  divider: "#dfe1e4"
  scrim: "#23272b80"
  hero-start: "#d6dde4"
  hero-end: "#e6eaee"
  tint-lilac: "#d9d5e8"
  tint-peach: "#fbecd2"
  tint-blue: "#d9e0e8"
  tint-green: "#d9e4d2"

typography:
  display-offer:
    fontFamily: "Mulish, system-ui, sans-serif"
    fontSize: 34px
    fontWeight: 800
    lineHeight: 1.5
  display-hero:
    fontFamily: "Mulish, system-ui, sans-serif"
    fontSize: 30px
    fontWeight: 800
    lineHeight: 1.3
  heading-section:
    fontFamily: "Mulish, system-ui, sans-serif"
    fontSize: 22px
    fontWeight: 800
    lineHeight: 1.5
  heading-logo:
    fontFamily: "Mulish, system-ui, sans-serif"
    fontSize: 20px
    fontWeight: 800
    lineHeight: 1.1
  heading-phone:
    fontFamily: "Mulish, system-ui, sans-serif"
    fontSize: 18px
    fontWeight: 800
    lineHeight: 1.5
  body-md:
    fontFamily: "Mulish, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  price:
    fontFamily: "Mulish, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 1.5
  button-md:
    fontFamily: "Mulish, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 800
    lineHeight: 1.5
  nav-link:
    fontFamily: "Mulish, system-ui, sans-serif"
    fontSize: 13px
    fontWeight: 700
    lineHeight: 1.5
  body-hero:
    fontFamily: "Mulish, system-ui, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.5
  button-sm:
    fontFamily: "Mulish, system-ui, sans-serif"
    fontSize: 12px
    fontWeight: 800
    lineHeight: 1.5
  tab:
    fontFamily: "Mulish, system-ui, sans-serif"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.5
  label-strong:
    fontFamily: "Mulish, system-ui, sans-serif"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 1.5
  body-sm:
    fontFamily: "Mulish, system-ui, sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.5
  caption:
    fontFamily: "Mulish, system-ui, sans-serif"
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1.5
  badge:
    fontFamily: "Mulish, system-ui, sans-serif"
    fontSize: 10px
    fontWeight: 800
    lineHeight: 1.5

rounded:
  xs: 2px
  sm: 4px
  md: 6px
  lg: 8px
  full: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 20px
  xl: 24px
  xxl: 32px
  huge: 48px

components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-md}"
    rounded: "{rounded.xs}"
    padding: 10px 24px
  button-secondary:
    backgroundColor: "{colors.band}"
    textColor: "{colors.ink}"
    typography: "{typography.button-md}"
    rounded: "{rounded.xs}"
    padding: 10px 24px
  button-white:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.xs}"
    padding: 10px 26px
  button-shop-category:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.nav-link}"
    rounded: "{rounded.xs}"
    padding: 12px 22px
  product-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: 16px
  category-tile:
    backgroundColor: "{colors.tile}"
    textColor: "{colors.ink}"
    typography: "{typography.label-strong}"
    rounded: "{rounded.sm}"
    padding: 24px 8px
  badge-sale:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.badge}"
    rounded: "{rounded.xs}"
    padding: 1px 6px
  badge-count:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.badge}"
    rounded: "{rounded.lg}"
    padding: 0 3px
  countdown-timer:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.label-strong}"
    rounded: "{rounded.xs}"
    padding: 5px 12px
  signup-panel:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: 28px 24px
  text-input:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.xs}"
    padding: 10px 12px
  search-bar:
    backgroundColor: "{colors.band}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: 10px 12px
  promo-card:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.display-hero}"
    rounded: "{rounded.md}"
    padding: 40px 32px
  hero-slide:
    backgroundColor: "{colors.hero-start}"
    textColor: "{colors.ink-hero}"
    typography: "{typography.display-hero}"
    rounded: "{rounded.md}"
    padding: 40px 48px
  hero-copy:
    textColor: "{colors.ink-hero-soft}"
    typography: "{typography.body-hero}"
  product-name:
    textColor: "{colors.link}"
    typography: "{typography.body-sm}"
  price-regular:
    textColor: "{colors.price}"
    typography: "{typography.price}"
  price-deal:
    textColor: "{colors.accent}"
    typography: "{typography.price}"
  caption-text:
    textColor: "{colors.muted}"
    typography: "{typography.caption}"
  filter-tab:
    textColor: "{colors.ink-soft}"
    typography: "{typography.tab}"
  filter-tab-active:
    textColor: "{colors.ink}"
    typography: "{typography.button-sm}"
  row-arrow:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.xs}"
    size: 24px
  row-arrow-disabled:
    backgroundColor: "{colors.hairline}"
    textColor: "{colors.muted}"
    rounded: "{rounded.xs}"
    size: 24px
  search-divider:
    backgroundColor: "{colors.divider}"
    width: 1px
  brand-tile-lilac:
    backgroundColor: "{colors.tint-lilac}"
    rounded: "{rounded.sm}"
    height: 190px
  brand-tile-peach:
    backgroundColor: "{colors.tint-peach}"
    rounded: "{rounded.sm}"
    height: 190px
  brand-tile-blue:
    backgroundColor: "{colors.tint-blue}"
    rounded: "{rounded.sm}"
    height: 190px
  brand-tile-green:
    backgroundColor: "{colors.tint-green}"
    rounded: "{rounded.sm}"
    height: 190px
  dialog:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: 24px
    width: 480px
  dialog-scrim:
    backgroundColor: "{colors.scrim}"
  dialog-title:
    textColor: "{colors.ink}"
    typography: "{typography.heading-section}"
  dialog-body:
    textColor: "{colors.ink-soft}"
    typography: "{typography.body-md}"
  dialog-close:
    backgroundColor: "{colors.band}"
    textColor: "{colors.ink}"
    typography: "{typography.button-md}"
    rounded: "{rounded.xs}"
    size: 32px
  breadcrumb:
    textColor: "{colors.ink-soft}"
    typography: "{typography.body-sm}"
  breadcrumb-current:
    textColor: "{colors.ink}"
    typography: "{typography.label-strong}"
  product-title:
    textColor: "{colors.ink}"
    typography: "{typography.display-hero}"
  product-image:
    backgroundColor: "{colors.canvas}"
    rounded: "{rounded.sm}"
    height: 420px
  product-panel:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: 24px
  product-price:
    textColor: "{colors.price}"
    typography: "{typography.heading-section}"
  product-price-deal:
    textColor: "{colors.accent}"
    typography: "{typography.heading-section}"
  rating:
    textColor: "{colors.primary}"
    typography: "{typography.body-sm}"
  quantity-button:
    backgroundColor: "{colors.band}"
    textColor: "{colors.ink}"
    typography: "{typography.button-md}"
    rounded: "{rounded.xs}"
    size: 40px
  quantity-value:
    textColor: "{colors.ink}"
    typography: "{typography.button-md}"
  wishlist-button:
    backgroundColor: "{colors.band}"
    textColor: "{colors.ink-soft}"
    typography: "{typography.button-md}"
    rounded: "{rounded.full}"
    size: 40px
---

## Overview

Farmart is a grocery storefront, and everything on the page serves browsing and buying. A white canvas (`{colors.canvas}`) alternates with soft grey bands (`{colors.band}`), so each section reads as its own aisle. The source of truth for these values is `public/style.css`, and the page itself is `public/index.html`.

The color system has two working accents. **Yellow** (`{colors.primary}` — `#f8b42e`) means "act": every main call to action uses it. **Coral red** (`{colors.accent}` — `#e8614d`) means "deal": discount badges, sale prices, the countdown and the signup offer. Keep those meanings separate.

Typography uses **Mulish** throughout. Headings, prices and buttons run heavy (700–800) against quiet 12–14px body text, which keeps dense product rows easy to scan.

**Key Characteristics:**
- White canvas with grey bands marking the hero and the bottom product sections.
- Yellow for actions, coral for deals, and blue only for product names.
- Horizontal product rows with exactly one expanded card per row.
- Tight corners: 2px on buttons, 4px on cards and 6px on hero panels.
- Flat surfaces, with a single soft shadow reserved for the active or hovered item.
- Large full-color imagery centered on plain or pastel tiles.

## Colors

### Brand & Accent
- **Farmart Yellow** (`{colors.primary}` — `#f8b42e`): Primary buttons, count badges, active arrows, progress fills, star ratings and the promo card.
- **Deal Coral** (`{colors.accent}` — `#e8614d`): Sale badges, discounted prices, the countdown timer, the 15% OFF heading and nav hover text.
- **Link Blue** (`{colors.link}` — `#3a9bd9`): Product names and the keyboard focus ring.
- **Price Green** (`{colors.price}` — `#3f8f4f`): Regular, non-discounted prices.

### Surface
- **Canvas** (`{colors.canvas}` — `#ffffff`): Page background, cards and form inputs.
- **Band** (`{colors.band}` — `#f3f4f5`): Section bands, the search bar and the heart button.
- **Tile** (`{colors.tile}` — `#fafafa`): Resting category tiles.
- **Cream** (`{colors.cream}` — `#fdf5ea`): The signup panel only.
- **Hero Slate** (`{colors.hero-start}` to `{colors.hero-end}`): The 120deg hero slider gradient.
- **Pastel Tints** (`{colors.tint-lilac}`, `{colors.tint-peach}`, `{colors.tint-blue}`, `{colors.tint-green}`): Featured brand image tiles, one tint per tile.
- **Scrim** (`{colors.scrim}` — `#23272b80`): Ink at 50% opacity, used behind dialogs only.

### Text
- **Ink** (`{colors.ink}` — `#23272b`): Default text, and text on yellow.
- **Ink Hero** (`{colors.ink-hero}` — `#3c4750`): Hero headline on the slate gradient.
- **Ink Soft** (`{colors.ink-soft}` — `#5d646b`): Inactive filter tabs.
- **Ink Hero Soft** (`{colors.ink-hero-soft}` — `#66717b`): Hero supporting copy.
- **Muted** (`{colors.muted}` — `#8b9096`): Captions, units, struck-through prices and "All Offers" links.

### Lines
- **Hairline** (`{colors.hairline}` — `#eceef0`): Progress tracks and disabled arrows.
- **Divider** (`{colors.divider}` — `#dfe1e4`): The rule between the search category and input.

### Contrast

Measured against WCAG 2.1 AA, which needs 4.5:1 for body-size text.

| Pair | Ratio | Status |
|---|---|---|
| Ink on canvas | 15.04:1 | Pass |
| Ink on yellow | 8.28:1 | Pass |
| Ink Hero on hero slate | 6.94:1 | Pass |
| Ink Soft on band | 5.45:1 | Pass |
| Price green on canvas | 4.00:1 | Fails at body size |
| Ink Hero Soft on hero slate | 3.64:1 | Fails at body size |
| White on coral | 3.36:1 | Fails at body size |
| Muted on canvas | 3.22:1 | Fails at body size |
| Coral on cream | 3.11:1 | Passes only as large text, as in the 34px offer heading |
| Link blue on canvas | 3.06:1 | Fails at body size |
| Yellow stars on canvas | 1.82:1 | Decorative only, and the rating needs a text alternative |

The failing pairs match the current page and are known gaps. Don't reuse them for new text that people need to read, and darken the token if a pair has to carry important information.

## Typography

### Font Family
**Mulish** loads from Google Fonts at weights 400, 600, 700 and 800, and falls back to `system-ui, sans-serif`. Emoji placeholders use a separate stack: `"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`.

### Hierarchy

| Token | Size | Weight | Line height | Use |
|---|---|---|---|---|
| `{typography.display-offer}` | 34px | 800 | 1.5 | Signup offer |
| `{typography.display-hero}` | 30px | 800 | 1.3 | Hero and promo headlines |
| `{typography.heading-section}` | 22px | 800 | 1.5 | Section titles |
| `{typography.heading-logo}` | 20px | 800 | 1.1 | Wordmark |
| `{typography.heading-phone}` | 18px | 800 | 1.5 | Support phone number |
| `{typography.body-md}` | 14px | 400 | 1.5 | Default body |
| `{typography.price}` | 14px | 700 | 1.5 | Product prices |
| `{typography.button-md}` | 14px | 800 | 1.5 | Primary buttons |
| `{typography.nav-link}` | 13px | 700 | 1.5 | Main navigation |
| `{typography.body-hero}` | 13px | 400 | 1.5 | Hero supporting copy |
| `{typography.button-sm}` | 12px | 800 | 1.5 | White buttons, selected filter tab |
| `{typography.tab}` | 12px | 600 | 1.5 | Filter tabs |
| `{typography.label-strong}` | 12px | 700 | 1.5 | Category labels, timer |
| `{typography.body-sm}` | 12px | 400 | 1.5 | Product names, inputs |
| `{typography.caption}` | 11px | 400 | 1.5 | Units, sold counts, helper text |
| `{typography.badge}` | 10px | 800 | 1.5 | Sale and count badges |

### Principles
- Use weight rather than size to create emphasis inside a card.
- Keep letter spacing at the default. The only exception is the `GROCERY` logo tagline at `0.1em`.
- Use `font-variant-numeric: tabular-nums` for countdown digits so the timer doesn't jitter.

## Layout

### Spacing System
Spacing follows `{spacing.xxs}` 4px, `{spacing.xs}` 8px, `{spacing.sm}` 12px, `{spacing.md}` 16px, `{spacing.lg}` 20px, `{spacing.xl}` 24px, `{spacing.xxl}` 32px and `{spacing.huge}` 48px. Sections use 32px of vertical padding, and rows use a 16px gap.

### Grid & Container
- Content sits in a centered container with a 1200px maximum width and 16px side padding.
- The hero is a two-column grid at `2fr 1fr`.
- Top Saver is a grid of `minmax(0, 1fr) 280px`, with products on the left and signup on the right.
- Scrolling rows show 8 category tiles, 4 brands, 4 Top Saver products or 6 standard products at desktop width.

### Whitespace Philosophy
Rows are dense, while sections stay clearly separated. Group related items tightly and use the band change and section padding to mark a new topic.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| Flat | No shadow | Default for all surfaces |
| Raised | `0 12px 32px rgb(0 0 0 / 0.1)` | Active product card, hovered category tile, hovered buttons, dialogs |

Use one shadow value only. Rows need 12px of padding with a matching negative margin, because a scroll container otherwise clips card shadows.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `{rounded.xs}` | 2px | Buttons, inputs, sale badges, the countdown |
| `{rounded.sm}` | 4px | Cards, tiles, the search bar, the signup panel |
| `{rounded.md}` | 6px | Hero slider, promo card and dialogs |
| `{rounded.lg}` | 8px | Count badges |
| `{rounded.full}` | 9999px | Circular heart button |

### Imagery
Product imagery is currently emoji, standing in for photography. Real product photos should be cut out and centered on white. Brand tiles should keep one pastel background each, with the subject centered.

## Components

### Buttons
- **`button-primary`**: Yellow fill with ink text for Add To Cart and Register Now. It's full width inside product cards.
- **`button-white`**: White fill for Shop Now on hero and promo panels.
- **`button-secondary`**: Grey fill for the lesser action beside `button-primary`, such as Cancel in a dialog. Use it on white surfaces, where `button-white` would disappear.
- **`button-shop-category`**: The yellow navigation button.
- **Hover**: Buttons gain the Raised shadow. Their colors don't change.

### Cards & Containers
- **`product-card`**: White card holding the sale badge, heart, image, brand, name, rating, unit and price.
- **Active state**: The active card adds the Raised shadow and reveals the quantity stepper, line total and `button-primary`. Exactly one card per row is active, and it follows pointer and keyboard focus.
- **Row alignment**: Cards align to the top, so the active card extends below its neighbors.
- **Top Saver variant**: Inactive cards have a transparent background and add a sold progress bar.
- **`category-tile`**: Fixed 170px height, with an image above a centered label. It turns white and gains the Raised shadow on hover.

### Dialogs
- **`dialog`**: White modal panel, 480px wide and centered in the viewport, with the Raised shadow. Build it on the native `<dialog>` element opened with `showModal()`.
- **`dialog-scrim`**: Covers the page behind the panel.
- **`dialog-title`**: One short heading that states the decision.
- **`dialog-body`**: Supporting text. Keep it to what the person needs in order to decide.
- **`dialog-close`**: 32px square in the top-right corner of the panel.
- **Actions**: Right-aligned below the body, with `button-secondary` first and `button-primary` last. A dialog has one primary action.
- **Dismissal**: Escape, the close button and a click on the scrim all dismiss the dialog.
- **Focus**: Focus starts on `button-secondary`, the safe choice, and stays inside the dialog while it's open. It returns to the trigger when the dialog closes. The page behind doesn't scroll.

### Product Detail
- **Page layout**: A band holds the breadcrumb and a two-column grid, with `product-image` on the left and `product-panel` on the right. A second panel holds the description and details. Related products follow on the canvas.
- **`product-image`**: White 420px tile with the product centered. A `badge-sale` sits in the top-left corner when the product is discounted.
- **`product-panel`**: White panel holding the brand, title, rating, unit, price and buying controls.
- **`product-title`**: The page's only `<h1>`.
- **`product-price`**: 22px regular price. `product-price-deal` is the discounted version, with the old price struck through beside it in `caption-text`. Both pass contrast as large text.
- **`rating`**: Yellow stars followed by the review count. Always give it a text alternative, because the stars alone fail contrast.
- **`breadcrumb`**: Links back through the catalog. `breadcrumb-current` marks the current page and isn't a link.
- **`quantity-button`**: 40px step button beside a `quantity-value`. Quantity runs from 1 to 99, and a button is disabled at its limit.
- **`wishlist-button`**: 40px circle. The heart changes from outline to filled when saved, so the state doesn't rely on color.
- **Related row**: Shows 4 products. It follows the one-expanded-card rule and scrolls sideways when it doesn't fit.

### Inputs & Forms
- **`text-input`**: White field with a transparent 1px border.
- **`search-bar`**: Grey container holding a category select, a divider, the search input and a submit button.
- **`signup-panel`**: Cream panel with centered content and a coral `{typography.display-offer}` heading.
- Every input keeps a visually hidden `<label>`. A placeholder doesn't replace it.

### Navigation
- **Top bar**: Logo, search, phone number, account, wishlist and cart.
- **Main nav**: `button-shop-category`, then a horizontally scrolling link list, then Recently Viewed. Links turn coral on hover.

### Pills, Tags, and Chips
- **`badge-sale`**: Coral "Save 27%" label in the top-left corner of a product card.
- **`badge-count`**: Yellow counter on the wishlist and cart icons.
- **`countdown-timer`**: Coral label beside the Top Saver heading.

### Signature Components
- **Section header**: Title, optional "All Offers" link or filter tabs, and paired row arrows aligned right.
- **`row-arrow`**: 24px square, yellow when the row can scroll that way. `row-arrow-disabled` uses `{colors.hairline}`.
- **`filter-tab`**: Plain text button. `filter-tab-active` uses ink at weight 800 and sets `aria-pressed`.
- **Hero dots**: 20px squares, with yellow marking the current slide.
- **Sold bar**: 4px progress bar with a yellow fill on a `{colors.hairline}` track.

## Do's and Don'ts

### Do
- Use yellow for the main action in any group.
- Use a dialog only for a decision that must interrupt the task.
- Use coral only for deals, urgency and discounts.
- Keep exactly one expanded card per row.
- Keep corners between 2px and 6px on rectangular elements.
- Keep the visible focus ring: 2px `{colors.link}` with a 2px offset.
- Reference tokens in new work instead of adding new hex values.

### Don't
- Don't use coral for a primary button, or yellow for a discount badge.
- Don't add shadows to resting cards, or introduce a second shadow value.
- Don't use pill-shaped buttons or large corner radii.
- Don't use yellow for text on white, because it has only 1.82:1 contrast.
- Don't rely on color alone to show a state. Tabs also change weight, and disabled arrows are truly disabled.
- Don't let a row push the page wider than the viewport. Rows scroll inside themselves.
- Don't stack one dialog on top of another.

## Responsive Behavior

### Breakpoints

| Name | Width | Key Changes |
|---|---|---|
| Desktop | > 1024px | Full header, two-column hero, signup beside products |
| Tablet | 641–1024px | Search on its own line; phone and Recently Viewed hidden; hero and Top Saver stack; 4 category tiles and 3 products per view |
| Mobile | ≤ 640px | Nav list on its own line; smaller hero; 3 category tiles, 1.5 brands and 2 products per view; cart text hidden |

### Touch Targets
New controls should be at least 24×24px, and 44×44px is preferred on touch screens. The quantity stepper buttons are 20×24px today, which is a known gap. Widen them if a layout change allows it.

### Collapsing Strategy
- Rows keep scrolling horizontally and show fewer items per view rather than wrapping.
- Hero headlines drop from 30px to 24px on mobile, and the art drops from 190px to 96px.
- Filter tabs wrap onto extra lines.
- Product detail stacks the image above the panel at 1024px and below, and the image drops to 280px tall on mobile.
- Dialogs keep a 16px gap from every viewport edge, and their content scrolls inside the panel when it's too tall.
- The page must have no sideways scroll down to 320px wide.

### Image Behavior
Images stay centered in their tiles and scale with the tile. Row scrolling respects `prefers-reduced-motion` by turning smooth scrolling off.

## Iteration Guide

1. Focus on ONE component at a time.
2. Reference component names and tokens directly (`{colors.primary}`, `{button-primary}`, `{rounded.xs}`).
3. Run `npx @google/design.md lint DESIGN.md` after edits.
4. Add new variants as separate entries.
5. Default body text to `{typography.body-md}`, and use `{typography.body-sm}` inside product cards.
6. When a value changes, update `public/style.css` and this file together so they stay in step.
7. Check new sections at 1400px, 1024px, 768px, 390px and 320px wide.
