---
'@nerdfish/react': patch
---

Lint fixes from the `@nerdfish/config` v3 upgrade:

- Focus styles key off `:focus-visible` instead of `:focus` / always-on `outline-none` (badge, combobox, command, dialog, attachment, and others), so focus rings show for keyboard users and not on mouse clicks.
- `transition-all` is narrowed to the properties that actually animate (`transition-colors`, `transition-opacity`, `transition-[height]`).
- Slider derives its displayed values from `value` during render instead of copying them into state with an effect, so a controlled slider no longer lags one render behind. The tooltip hides through a one-off `pointerup` listener added on press.
- Calendar focuses the active day through a callback ref instead of an effect; CalendarMini computes its default start date at render.
- Internal: React 19 `use()` / `<Context>` instead of `useContext` / `<Context.Provider>`.
