---
'@nerdfish/react': minor
'@nerdfish/utils': minor
---

Add elevation and interaction-state tokens.

- `shadow-hairline`, `shadow-raised`, `shadow-floating` and `shadow-overlay`: a soft shadow meant to pair with a hairline border, defined per theme so it stays visible in dark mode.
- `bg-state-hover`, `bg-state-selected` and `bg-state-active`: tints of the text color for hover, selected and pressed backgrounds.

Components use them instead of ad-hoc Tailwind shadows: inputs, outline buttons, toggles, switch, radio, OTP and the selected tab are `hairline`; card, slider thumb and the floating sidebar are `raised`; menus, popovers, select, combobox, tooltips and the chart tooltip are `floating`; dialog, alert dialog and sheet are `overlay`. Floating and overlay layers get a softer, wider shadow than before. Toggle's pressed state uses `bg-state-selected` / `bg-state-active`.

`cn` (`@nerdfish/utils`) merges the new shadow names with other `shadow-*` classes.
