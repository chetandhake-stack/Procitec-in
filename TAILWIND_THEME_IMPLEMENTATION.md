# TAILWIND_THEME_IMPLEMENTATION.md

## Purpose
This guide explains how to implement the Procitec design system using Tailwind CSS.

Goal:
- Map DESIGN_TOKENS.md to Tailwind theme variables
- Ensure consistent UI across the project
- Avoid hardcoded styles
- Enable reusable component system

---

## Theme implementation

Tailwind 4 runs through the Vite plugin in `astro.config.mjs`. The shared theme is defined with `@theme inline` in `src/styles/global.css` and imported by the Astro layout. Add tokens there when an approved design change requires them.

## Base styles

Edit `src/styles/global.css`.

```css
body {
  @apply bg-background text-text-primary antialiased;
}
```

---

## Step 3: Standard UI Classes

### Buttons

```tsx
export const buttonVariants = {
  primary: "bg-primary text-white hover:bg-primary-hover",
  secondary: "border border-border text-text-primary hover:bg-muted",
};
```

---

### Card

```tsx
export const card = "bg-white shadow-soft rounded-md p-6";
```

---

### Container

```tsx
export const container = "mx-auto max-w-6xl px-6";
```

---

## Step 4: Component Strategy

Create reusable components:

- Button
- Card
- Container
- SectionHeader
- Input
- Table

Keep all styling aligned with tokens.

---

## Step 5: Usage Rules

DO:
- Use Tailwind classes based on tokens
- Keep styles consistent
- Reuse components

DO NOT:
- Hardcode colors or spacing
- Create random variants
- Mix inconsistent styles

---

## Step 6: Codex Instructions

When working with Codex:

```text
Use Tailwind theme from TAILWIND_THEME_IMPLEMENTATION.md.
Do not introduce new colors or spacing values.
Use existing tokens and reusable components.
```

---

## Final Principle

Tailwind is not just utility classes.

It is your design system engine.

If configured correctly:
- UI becomes consistent
- Development becomes faster
- Codex becomes reliable
