---
'@nerdfish/react': major
---

Rename color tokens to the `on-*` convention. Color values are unchanged. See the **Migrating to v2** docs page for a codemod that rewrites classes and theme variables for you.

**Theme variables** (what you override in `:root` / `.dark`):

| v1 | v2 |
| --- | --- |
| `--base` | `--background` |
| `--mantle` / `--crust` | `--background-muted` / `--background-secondary` |
| `--surface-0` / `-1` / `-2` | `--surface` / `--surface-muted` / `--surface-strong` |
| `--text` / `--subtext-0` | `--foreground` / `--foreground-muted` |
| `--overlay-0` / `-1` / `-2` | `--border` / `--ring` / `--border-strong` |
| `--brand` / `--brand-contrast` | `--accent` / `--on-accent` |
| `--{status}-contrast` | `--on-{status}` |
| `--{status}-background` | `--{status}-container` |
| `--{status}-muted` | `--on-{status}-container` |

The foreground-subtle value moved from `--overlay-1` to `--foreground-subtle`.

**Utilities** (`{status}` is `destructive`, `success`, `info` or `warning`):

| v1 | v2 |
| --- | --- |
| `*-accent-contrast` | `*-on-accent` |
| `*-{status}-contrast` | `*-on-{status}` |
| `*-{status}-background` | `*-{status}-container` |
| `*-{status}-background-muted` | `*-{status}-container/50` |
| `*-{status}-muted` | `*-on-{status}-container` |
| `*-background-inverted` / `*-foreground-inverted` | `*-inverse` / `*-on-inverse` |
| `*-background-surface[-muted\|-secondary]` | `*-surface[-muted\|-strong]` |
| `*-popover` / `*-popover-contrast` | `*-surface` / `*-foreground` |
| `*-sidebar*` | `background`, `foreground`, `background-muted`, `inverse`, `on-inverse`, `border`, `ring` |

Removed: `foreground-body`, `foreground-headline`, `foreground-subtitle`, `foreground-label`, `foreground-link` (use `foreground` / `foreground-muted`), `background-overlay*` (use `border` / `ring` / `border-strong`), `--accent-muted`.

Added: `border-strong`.

`--spacing` is now `0.25rem` instead of `4px`. It matches at the default font size, and spacing now scales with the user's font size.

New nested-corner utilities: the parent declares `nest-radius-{radius}` and `nest-inset-{spacing}`, and children use `rounded-inner` (parent radius minus inset, never below 0). Without a declaration, `rounded-inner` assumes the popover pairing. Menu items, tabs triggers, item media and toast icons use it now; their radii are unchanged.

`--color-gray-500` is now defined. Before, `*-gray-500` fell back to Tailwind's default gray.

With `cn` now merging design-system classes (see `@nerdfish/utils`), variant overrides that never applied now do. Attachment `size="xs"` uses `rounded-base` (12px, was 16px), and Tabs `variant="line"` list gaps are 36 / 32 / 16 / 16px for lg / md / sm / xs (were 24 / 16 / 8 / 4px). A `className` override of spacing or radius on any component now wins reliably.

Fixes: classes that matched no token now work (empty icon background, date-field invalid text, context-menu open sub-trigger). The sidebar `outline` menu button now shows its 1px ring.
