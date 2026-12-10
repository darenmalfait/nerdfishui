# @nerdfish/utils

## 3.1.1

### Patch Changes

- Remove unused decorative utilities.

  - `animate-shake`, `animate-pop`, `animate-rubber`, `animate-squeeze`,
    `animate-loader` and `animate-loader-inner`, with their keyframes. No
    component used them.
  - `bg-blurred`.

  `cn` (`@nerdfish/utils`) no longer lists the removed animation names.

  See the v3 migration guide for replacements.

## 3.1.0

### Minor Changes

- `cn` now understands the Nerdfish theme scales, so conflicting design-system
  classes merge like core Tailwind ones: the last one wins. This covers spacing
  (`bff` … `strangers`, `proximity-*`, `popover*`), radius (`compact`, `base`,
  `container`, `page`, `popover`, `inner`), durations (`fast-min` … `slow-max`),
  `ease-standard`, the custom animations, and `nest-radius-*` / `nest-inset-*`.

  Before, `cn('p-bff', 'p-friends')` kept both classes and CSS order decided the
  winner, so a `className` override of padding or radius often had no effect.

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

### Patch Changes

- The build now empties `dist` before writing, so files left over from earlier
  builds are no longer published. `@nerdfish/react`'s `dist` still contained
  2025-era bundled dependency copies (including a broken `sonner`) that could
  shadow the real packages and break imports such as `@nerdfish/react/toast`.

## 3.0.1

### Patch Changes

- Color pallette changes

## 3.0.0

### Major Changes

- use named props in `useControllableState`

### Minor Changes

- expose utils per type for better treeshaking

## 2.0.1

### Patch Changes

- update to react 19

- adjust dependencies

## 2.0.0

### Major Changes

- Move hooks to ui

  ## What does this mean?

  All hooks that were previously in `@nerdfish/utils` are now in `@nerdfish/ui`.

  This is a breaking change for any code that imports hooks from
  `@nerdfish/utils`.

  `useControllableState`, `useCopyToClipboard`, `useMediaQuery` are some
  examples of hooks that were previously in `@nerdfish/utils`.

  If you are using these hooks in your code, you will need to update your
  imports to point to `@nerdfish/ui` instead of `@nerdfish/utils`.

## 1.7.0

### Minor Changes

- add `useCopyToClipboard` hook to utils

## 1.6.6

### Patch Changes

- Updated dependency `framer-motion` to `^11.2.10`.
  ([#169](https://github.com/darenmalfait/nerdfishui/pull/169))

  Updated dependency `lucide-react` to `^0.383.0`. Updated dependency
  `@types/node` to `^20.14.2`. Updated dependency `tsup` to `^8.1.0`.

- Updated dependency `prettier` to `^3.3.0`.
  ([#170](https://github.com/darenmalfait/nerdfishui/pull/170))

  Updated dependency `eslint-config-daren` to `^5.1.0`. Updated dependency
  `eslint-config-turbo` to `^1.13.4`. Updated dependency `eslint-plugin-react`
  to `^7.34.2`.

## 1.6.5

### Patch Changes

- Updated dependency `@types/react` to `^18.3.3`.
  ([#162](https://github.com/darenmalfait/nerdfishui/pull/162))

  Updated dependency `react` to `>=18.3.1`. Updated dependency `react-dom` to
  `>=18.3.1`.

## 1.6.4

### Patch Changes

- Updated dependency `@tailwindcss/typography` to `^0.5.13`.
  ([#154](https://github.com/darenmalfait/nerdfishui/pull/154))

  Updated dependency `styled-jsx` to `^5.1.3`. Updated dependency `tailwindcss`
  to `^3.4.3`. Updated dependency `tailwind-merge` to `^2.3.0`.

## 1.6.3

### Patch Changes

- Updated dependency `@next/env` to `^14.1.3`.
  ([#149](https://github.com/darenmalfait/nerdfishui/pull/149))

  Updated dependency `@next/mdx` to `^14.1.3`. Updated dependency `date-fns` to
  `^3.4.0`. Updated dependency `framer-motion` to `^11.0.12`. Updated dependency
  `lucide-react` to `^0.356.0`. Updated dependency `next` to `^14.1.3`. Updated
  dependency `typescript` to `^5.4.2`. Updated dependency `@types/node` to
  `^20.11.26`. Updated dependency `@types/react` to `^18.2.65`. Updated
  dependency `@types/react-dom` to `^18.2.21`. Updated dependency `autoprefixer`
  to `^10.4.18`. Updated dependency `postcss-loader` to `^8.1.1`. Updated
  dependency `postcss-nesting` to `^12.1.0`. Updated dependency `sonner` to
  `^1.4.3`.

- Updated dependency `@types/eslint` to `^8.56.5`.
  ([#148](https://github.com/darenmalfait/nerdfishui/pull/148))

  Updated dependency `eslint` to `^8.57.0`. Updated dependency
  `eslint-config-next` to `14.1.3`. Updated dependency `eslint-config-daren` to
  `^5.0.4`. Updated dependency `eslint-config-turbo` to `^1.12.5`. Updated
  dependency `eslint-plugin-react` to `^7.34.0`. Updated dependency
  `eslint-plugin-tailwindcss` to `^3.15.1`.

## 1.6.2

### Patch Changes

- Updated dependency `@mdx-js/loader` to `^3.0.1`.
  ([#141](https://github.com/darenmalfait/nerdfishui/pull/141))

  Updated dependency `@mdx-js/react` to `^3.0.1`. Updated dependency
  `framer-motion` to `^11.0.5`. Updated dependency `lucide-react` to `^0.336.0`.
  Updated dependency `match-sorter` to `^6.3.4`. Updated dependency
  `@types/node` to `^20.11.20`. Updated dependency `@types/react` to `^18.2.57`.
  Updated dependency `@types/react-dom` to `^18.2.19`. Updated dependency
  `postcss` to `^8.4.35`. Updated dependency `postcss-import` to `^16.0.1`.
  Updated dependency `postcss-nesting` to `^12.0.3`. Updated dependency
  `rehype-pretty-code` to `~0.13.0`. Updated dependency `tsup` to `^8.0.2`.

## 1.6.1

### Patch Changes

- Updated dependency `lucide-react` to `^0.321.0`.
  ([#137](https://github.com/darenmalfait/nerdfishui/pull/137))

  Updated dependency `@types/node` to `^20.11.16`. Updated dependency
  `@types/react` to `^18.2.52`. Updated dependency `npm-run-all2` to `^5.0.2`.
  Updated dependency `postcss-loader` to `^8.1.0`. Updated dependency `vaul` to
  `^0.9.0`.

- Updated dependency `prettier` to `^3.2.5`.
  ([#138](https://github.com/darenmalfait/nerdfishui/pull/138))

  Updated dependency `eslint-config-turbo` to `^1.12.2`.

## 1.6.0

### Minor Changes

- added new `deprecateComponent` and `deprecateProp` utility functions

## 1.5.1

### Patch Changes

- Updated dependency `tailwind-merge` to `^2.2.1`.
  ([#128](https://github.com/darenmalfait/nerdfishui/pull/128))

## 1.5.0

### Minor Changes

- [`919da65`](https://github.com/darenmalfait/nerdfishui/commit/919da65a22e64fc95ae50a09bceec96503c6e730)
  Thanks [@darenmalfait](https://github.com/darenmalfait)! - add new slugify
  function

## 1.4.0

### Minor Changes

- [`f3bffed`](https://github.com/darenmalfait/nerdfishui/commit/f3bffed30b1ec15a81425728ed00b80d59dccb47)
  Thanks [@darenmalfait](https://github.com/darenmalfait)! - add use media query
  hook to utils

## 1.3.0

### Minor Changes

- [`5000b38`](https://github.com/darenmalfait/nerdfishui/commit/5000b3844fda8c1f41721d172bb9d7f469bcd294)
  Thanks [@darenmalfait](https://github.com/darenmalfait)! - add new color utils

## 1.2.1

### Patch Changes

- [#58](https://github.com/darenmalfait/nerdfishui/pull/58)
  [`078887c`](https://github.com/darenmalfait/nerdfishui/commit/078887cb73592e2c77fc2040c3cf58720185c29a)
  Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update
  all dependencies

## 1.2.0

### Minor Changes

- [#59](https://github.com/darenmalfait/nerdfishui/pull/59)
  [`b1be040`](https://github.com/darenmalfait/nerdfishui/commit/b1be04052b5d835f610d950d78f614f00fe4e3c0)
  Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update
  dependency clsx to v2

## 1.1.1

### Patch Changes

- [#49](https://github.com/darenmalfait/nerdfishui/pull/49)
  [`16180d0`](https://github.com/darenmalfait/nerdfishui/commit/16180d0501bd2b716fb23fc23d018fae2afe7c11)
  Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update
  all dependencies

## 1.1.0

### Minor Changes

- [`4bee241`](https://github.com/darenmalfait/nerdfishui/commit/4bee2417318c7e70006fe9bc45133c7e1240a15b)
  Thanks [@darenmalfait](https://github.com/darenmalfait)! - add multi-email
  component and util function

## 1.0.1

### Patch Changes

- [#23](https://github.com/darenmalfait/nerdfishui/pull/23)
  [`453c264`](https://github.com/darenmalfait/nerdfishui/commit/453c2640aa6b6450368bc44d3658c1a197be2937)
  Thanks [@renovate](https://github.com/apps/renovate)! - update dependencies
