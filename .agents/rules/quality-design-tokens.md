---
title: Semantic Design Tokens
impact: HIGH
impactDescription: Keeps the published UI coherent across consumers
tags: quality, design-tokens, tailwind, styling
---

## Semantic Design Tokens

**Impact: HIGH**

Tokens live in `packages/react/src/styles/` (`global.css`, `duration.css`,
`easing.css`, `animations.css`, `utilities.css`). Prefer semantic spacing and
color names over raw Tailwind / shadcn aliases.

### Spacing

| Class                       | ~Size | Use for                       |
| --------------------------- | ----- | ----------------------------- |
| `bff` / `p-bff` / `gap-bff` | 4px   | Tight gaps, xs padding        |
| `best-friends`              | 8px   | sm gaps/padding, icon spacing |
| `friends`                   | 16px  | default gaps/padding          |
| `casual`                    | 24px  | section spacing               |
| `acquaintances`             | 64px  | large layout gaps             |

**Incorrect:**

```tsx
'gap-2 px-2.5 py-2 mt-0.5'
```

**Correct:**

```tsx
'gap-best-friends px-best-friends py-best-friends mt-bff'
```

### Colors

Pairs use the `on-*` convention: `on-X` is readable on `X`. `foreground-*` is
readable on every neutral surface. `X-container` is a tinted `X` background for
`on-X-container` content.

| Avoid                                    | Use                                         |
| ---------------------------------------- | ------------------------------------------- |
| `bg-card` / `bg-popover`                 | `bg-surface`                                |
| `bg-muted`                               | `bg-background-muted`                       |
| `text-muted-foreground`                  | `text-foreground-muted`                     |
| `border` (alone)                         | `border-border`                             |
| `text-primary-foreground` / `-contrast`  | `text-on-accent`, `text-on-destructive`, …  |
| `bg-destructive/20` + `text-destructive` | `bg-destructive-container text-on-destructive-container` |
| `bg-foreground text-background`          | `bg-inverse text-on-inverse`                |

### Radius & motion

- Radius: `rounded-compact` · `rounded-base` · `rounded-container` ·
  `rounded-page`
- Elevation: `shadow-hairline` (controls, cards) · `shadow-raised` (segmented
  groups, slider thumbs) ·
  `shadow-floating` (menus, popovers, tooltips) · `shadow-overlay` (dialogs,
  sheets). Never raw `shadow-sm/md/lg` or `shadow-black/5`.
- Interaction states: `bg-state-hover` · `bg-state-selected` ·
  `bg-state-active` instead of ad-hoc `bg-inverse/10` or `bg-foreground/5`. Highlighted menu
  items use `bg-state-selected text-foreground`, never an inverted `bg-inverse`.
- New spacing / radius / shadow / duration / ease / animate theme key: also add it to
  the `extendTailwindMerge` lists in `packages/utils/src/class.ts`, or `cn`
  won't merge it with conflicting classes.
- Nested corners: never hand-write `rounded-[calc(…radius…-…padding…)]`. The
  parent declares `nest-radius-{radius}` + `nest-inset-{spacing}`, and the child
  uses `rounded-inner`. Items inside a popover need no declaration.
- Focus:
  `outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]`
- Duration: `duration-fast-min`, `duration-fast`, … · Easing: `ease-standard`

New animation utilities → `animations.css`. Layout/misc → `utilities.css`.
Import partials from `global.css`; don't dump large blocks into `global.css`.

Reference: `packages/react/src/styles/tokens.css`, `AGENTS.md`
