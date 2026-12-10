# @nerdfish/react

## 3.0.0

### Major Changes

- Rebuild `PhoneInput` on `react-international-phone`.

  - About 10 KB gzipped instead of about 107 KB. Flags load as a separate chunk
    on first use.
  - Formats as you type and switches country when you type or paste a dial code.
  - The country picker searches by name, ISO code and dial code, shows
    translated country names, and supports `preferredCountries` and `countries`.
  - Breaking: country codes are lowercase (`'be'`), and the
    `react-phone-number-input` props and `scrollAreaClassName` are removed. See
    the v3 migration guide.

- Remove unused decorative utilities.

  - `animate-shake`, `animate-pop`, `animate-rubber`, `animate-squeeze`,
    `animate-loader` and `animate-loader-inner`, with their keyframes. No
    component used them.
  - `bg-blurred`.

  `cn` (`@nerdfish/utils`) no longer lists the removed animation names.

  See the v3 migration guide for replacements.

### Patch Changes

- `Combobox` passes its item type through to `value`, `onValueChange`, `filter`
  and the other item callbacks, instead of typing them as `unknown`.

- Fixes from the `@nerdfish/config` 4.4.0 lint rules.

  - `className` now merges with the defaults on `CommandEmpty`,
    `ContextMenuPositioner`, `SelectPositioner` and `Toaster`. Before,
    `CommandEmpty` dropped it and the others replaced their own classes with it.
  - Buttons inside Filters, Phone Input and the Sidebar rail have
    `type="button"`, so they no longer submit a surrounding form.
  - `FieldError` drops duplicate messages, and renders nothing when no error has
    a message.
  - Filters applies `selectedOptionsClassName` to the selected-option icons in
    every select field, not only some. The check mark on a selected option is
    the foreground color in every option list.
  - Context values in Chart, Filters, Number Input, Radio Group, Switch, Tabs
    and Toggle Group are memoized, so consumers re-render less.
  - Renamed `CustomTooltipProps` to `ChartTooltipContentProps` and
    `SideMenuSubProps` to `SidebarMenuSubProps`. The old names remain as
    deprecated aliases.

- Filters and Slider import their sibling components (Command, Dropdown Menu,
  Popover, Switch, Tooltip) by relative path instead of through
  `@nerdfish/react/*`, so the built package no longer imports itself.

- Skeleton uses the `bg-state-selected` tint instead of `bg-inverse/10`. The
  Number Input scrub cursor no longer has a drop shadow.

- Updated dependencies
  [[`dfd7439`](https://github.com/darenmalfait/nerdfishui/commit/dfd7439980609a58166f60f347607462395035a9)]:
  - @nerdfish/utils@3.1.1

## 2.0.0

### Major Changes

- Rename color tokens to the `on-*` convention. Color values are unchanged. See
  the **Migrating to v2** docs page for a codemod that rewrites classes and
  theme variables for you.

  **Theme variables** (what you override in `:root` / `.dark`):

  | v1                             | v2                                                   |
  | ------------------------------ | ---------------------------------------------------- |
  | `--base`                       | `--background`                                       |
  | `--mantle` / `--crust`         | `--background-muted` / `--background-secondary`      |
  | `--surface-0` / `-1` / `-2`    | `--surface` / `--surface-muted` / `--surface-strong` |
  | `--text` / `--subtext-0`       | `--foreground` / `--foreground-muted`                |
  | `--overlay-0` / `-1` / `-2`    | `--border` / `--ring` / `--border-strong`            |
  | `--brand` / `--brand-contrast` | `--accent` / `--on-accent`                           |
  | `--{status}-contrast`          | `--on-{status}`                                      |
  | `--{status}-background`        | `--{status}-container`                               |
  | `--{status}-muted`             | `--on-{status}-container`                            |

  The foreground-subtle value moved from `--overlay-1` to `--foreground-subtle`.

  **Utilities** (`{status}` is `destructive`, `success`, `info` or `warning`):

  | v1                                                | v2                                                                                        |
  | ------------------------------------------------- | ----------------------------------------------------------------------------------------- |
  | `*-accent-contrast`                               | `*-on-accent`                                                                             |
  | `*-{status}-contrast`                             | `*-on-{status}`                                                                           |
  | `*-{status}-background`                           | `*-{status}-container`                                                                    |
  | `*-{status}-background-muted`                     | `*-{status}-container/50`                                                                 |
  | `*-{status}-muted`                                | `*-on-{status}-container`                                                                 |
  | `*-background-inverted` / `*-foreground-inverted` | `*-inverse` / `*-on-inverse`                                                              |
  | `*-background-surface[-muted\|-secondary]`        | `*-surface[-muted\|-strong]`                                                              |
  | `*-popover` / `*-popover-contrast`                | `*-surface` / `*-foreground`                                                              |
  | `*-sidebar*`                                      | `background`, `foreground`, `background-muted`, `inverse`, `on-inverse`, `border`, `ring` |

  Removed: `foreground-body`, `foreground-headline`, `foreground-subtitle`,
  `foreground-label`, `foreground-link` (use `foreground` / `foreground-muted`),
  `background-overlay*` (use `border` / `ring` / `border-strong`),
  `--accent-muted`.

  Added: `border-strong`.

  `--spacing` is now `0.25rem` instead of `4px`. It matches at the default font
  size, and spacing now scales with the user's font size.

  New nested-corner utilities: the parent declares `nest-radius-{radius}` and
  `nest-inset-{spacing}`, and children use `rounded-inner` (parent radius minus
  inset, never below 0). Without a declaration, `rounded-inner` assumes the
  popover pairing. Menu items, tabs triggers, item media and toast icons use it
  now; their radii are unchanged.

  `--color-gray-500` is now defined. Before, `*-gray-500` fell back to
  Tailwind's default gray.

  With `cn` now merging design-system classes (see `@nerdfish/utils`), variant
  overrides that never applied now do. Attachment `size="xs"` uses
  `rounded-base` (12px, was 16px), and Tabs `variant="line"` list gaps are 36 /
  32 / 16 / 16px for lg / md / sm / xs (were 24 / 16 / 8 / 4px). A `className`
  override of spacing or radius on any component now wins reliably.

  Fixes: classes that matched no token now work (empty icon background,
  date-field invalid text, context-menu open sub-trigger). The sidebar `outline`
  menu button now shows its 1px ring.

### Minor Changes

- Add a `canvas` color for app-shell backgrounds behind white sheets. It reuses
  `surface-muted` in light mode and `background-muted` in dark mode, so sheets
  stay raised in both. The inset Sidebar layout uses it: the sidebar and wrapper
  sit on the canvas and the inset main area reads as a white sheet.

- Blume-style CodeBlock chrome: overlay copy, vendored lazy language icons
  (`icon` slot / `false` to hide), `header={false}` to suppress chrome, and
  fixed shiki CSS variable tokens.

- Calmer controls, choice cards and rounder dialogs.

  - Checkbox and RadioGroupItem: checked is a solid `bg-accent` fill with an
    `on-accent` mark; unchecked is a white box with a hairline shadow and a
    `border-strong` hover. Fixes RadioGroupItem's `data-slot`, which read
    `radio-group-item relative`, and drops a non-existent `text-primary` class.
  - FieldLabel wrapping a Field (choice card): checked cards get an accent tint
    and accent border, using Base UI's `data-checked` (the old
    `data-[state=checked]` selector never matched). Cards use `rounded-base` and
    a `bg-state-hover` hover.
  - Badge `appearance="muted"`: status text uses `on-{status}-container` for
    contrast on the tint.
  - Button: new `variant="floating"`, a white surface with a hairline border and
    raised shadow for toolbars over content. Outline and ghost hover use
    `bg-state-hover`; outline's disabled border uses a real token.
  - Dialog and AlertDialog: `rounded-page` corners and `p-casual` padding.
    Dialog's close button sits at `friends` from the corner and its focus offset
    uses `surface`.

- Add elevation and interaction-state tokens.

  - `shadow-hairline`, `shadow-raised`, `shadow-floating` and `shadow-overlay`:
    a soft shadow meant to pair with a hairline border, defined per theme so it
    stays visible in dark mode.
  - `bg-state-hover`, `bg-state-selected` and `bg-state-active`: tints of the
    text color for hover, selected and pressed backgrounds.

  Components use them instead of ad-hoc Tailwind shadows: inputs, outline
  buttons, toggles, switch, radio, OTP and the selected tab are `hairline`;
  card, slider thumb and the floating sidebar are `raised`; menus, popovers,
  select, combobox, tooltips and the chart tooltip are `floating`; dialog, alert
  dialog and sheet are `overlay`. Floating and overlay layers get a softer,
  wider shadow than before. Toggle's pressed state uses `bg-state-selected` /
  `bg-state-active`.

  `cn` (`@nerdfish/utils`) merges the new shadow names with other `shadow-*`
  classes.

- Softer interaction styling and a segmented tabs variant.

  - Menus (DropdownMenu, ContextMenu, Select, Combobox, Command): the
    highlighted item is a soft `bg-state-selected` fill with regular text,
    instead of an inverted dark bar. Open submenu triggers use the same style.
  - NavigationMenu: hover, active and open states use `bg-state-hover`,
    `bg-state-selected` and `bg-state-active`.
  - Card rests on `shadow-hairline` (was `shadow-raised`), leaning on its
    hairline border.
  - Tabs: new `variant="segmented"`: a white group with a hairline border and
    raised shadow, where the selected tab is a soft fill instead of a white
    pill. It shares the default variant's sizes and pill shape.

### Patch Changes

- Replace Radix-era state selectors that never matched Base UI:

  - ContextMenu: open/close animations use `data-open` / `data-closed`, the
    popup sizes and scales from `--available-height` / `--transform-origin`, and
    an open submenu trigger is highlighted via `data-popup-open`.
  - Sidebar: menu buttons keep their hover style while their dropdown or
    collapsible is open (`data-popup-open` / `data-panel-open`), and menu
    actions stay visible while their dropdown is open.
  - Filters: the operator trigger is highlighted while its menu is open.
  - The `animate-accordion-down` / `animate-accordion-up` utilities animate to
    Base UI's `--accordion-panel-height`.

- The build now empties `dist` before writing, so files left over from earlier
  builds are no longer published. `@nerdfish/react`'s `dist` still contained
  2025-era bundled dependency copies (including a broken `sonner`) that could
  shadow the real packages and break imports such as `@nerdfish/react/toast`.

- Combobox: the chevron and clear button sit at the end of the input again.
  `ComboboxControl` was an inline `span` around a block-level input, so their
  `end-*` position was measured from the start of the line.

- Lint fixes from the `@nerdfish/config` v3 upgrade:

  - Focus styles key off `:focus-visible` instead of `:focus` / always-on
    `outline-none` (badge, combobox, command, dialog, attachment, and others),
    so focus rings show for keyboard users and not on mouse clicks.
  - `transition-all` is narrowed to the properties that actually animate
    (`transition-colors`, `transition-opacity`, `transition-[height]`).
  - Slider derives its displayed values from `value` during render instead of
    copying them into state with an effect, so a controlled slider no longer
    lags one render behind. The tooltip hides through a one-off `pointerup`
    listener added on press.
  - Calendar focuses the active day through a callback ref instead of an effect;
    CalendarMini computes its default start date at render.
  - Internal: React 19 `use()` / `<Context>` instead of `useContext` /
    `<Context.Provider>`.

- Hover, pressed and active backgrounds use the state tokens everywhere a
  component is transparent at rest: Item links, Toggle hover, Accordion
  triggers, DatePicker presets, the Combobox chip remove button, Filters,
  Sidebar menu buttons (hover, pressed, active, open) and the Tabs `button`
  variant's selected tab. They replace a mix of `bg-background-muted`,
  `bg-background-muted/10–60` and `bg-inverse/10–20`, so every hover is the same
  `bg-state-hover` tint and every selected item the same `bg-state-selected`
  tint. Components with an opaque resting fill (bubbles, attachment,
  input-backed triggers) keep their opaque hover.

- Toggle and ToggleGroup: the pressed state is now distinct from hover. Pressed
  toggles use `bg-inverse/10` (`bg-inverse/15` while hovered); before, pressed
  and hover shared `bg-background-muted`, so pressing a hovered toggle showed no
  change. The pressed classes now use the `data-pressed:` form, so a `className`
  override such as `data-pressed:bg-transparent` reliably replaces them.

- Updated dependencies
  [[`e40fd0a`](https://github.com/darenmalfait/nerdfishui/commit/e40fd0a4fd65259ba48930c605c34d113c32d70f),
  [`ab240a3`](https://github.com/darenmalfait/nerdfishui/commit/ab240a3ee8c9668b5846e79e71ca8880dbc6c45c),
  [`823dcff`](https://github.com/darenmalfait/nerdfishui/commit/823dcfff62ed7ddfd026d24a0be399bee872b0bf)]:
  - @nerdfish/utils@3.1.0

## 1.4.2

### Patch Changes

- Restore explicit `border-border` on surfaces that only set border width after
  the token refactor

- fix PhoneInput flex layout and value typing so the number field grows beside
  the country trigger and accepts E.164 strings

## 1.4.1

### Patch Changes

- Adjust accent color

## 1.4.0

### Minor Changes

- Add new Attachment component

- Added multiple Chat components

### Patch Changes

- adjust accent color tint

## 1.3.0

### Minor Changes

- add new duration tokens to theme

- feat(global): add more color utils

- Improve CodeBlock and add to docs

- Add easing tokens

### Patch Changes

- bump base-ui version

- color scheme changes

## 1.2.1

### Patch Changes

- Color pallette changes

- Updated dependencies
  [[`1a60bc3`](https://github.com/darenmalfait/nerdfishui/commit/1a60bc305abf808bba797b1ff91d4e3b9027f5d8)]:
  - @nerdfish/utils@3.0.1

## 1.2.0

### Minor Changes

- feat(hooks): add new use mount effect hook

## 1.1.2

### Patch Changes

- tweak light mode destructive colors and dark mode text-foreground-muted

- improve success color contrast

## 1.1.1

### Patch Changes

- `Button` slightly tweak hover styles

- Lighten color pallette

- `RadioGroup`: center icon

## 1.1.0

### Minor Changes

- add new `CalendarMini` component

### Patch Changes

- improve `PhoneInput` component

- Updated dependencies
  [[`21a4d95`](https://github.com/darenmalfait/nerdfishui/commit/21a4d95d5a4ad3a95f05dcbcbdfdc67d31aaac3f),
  [`ce05fcc`](https://github.com/darenmalfait/nerdfishui/commit/ce05fcc05e22f297adc756c54e0329afb10b704b)]:
  - @nerdfish/utils@3.0.0

## 1.0.5

### Patch Changes

- remove z indexes for portal components

## 1.0.4

### Patch Changes

- Add root element isolation and docs

- add `ProgressCircle` to `@nerdfish/react/progress`

## 1.0.3

### Patch Changes

- add `bg-blurred` util to config

## 1.0.2

### Patch Changes

- `Button`, `Input`, `Filters`: update sizing

## 1.0.1

### Patch Changes

- make titles bolder

- `Drawer`: add direction handling
