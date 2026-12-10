---
'@nerdfish/react': patch
---

Fixes from the `@nerdfish/config` 4.4.0 lint rules.

- `className` now merges with the defaults on `CommandEmpty`, `ContextMenuPositioner`, `SelectPositioner` and `Toaster`. Before, `CommandEmpty` dropped it and the others replaced their own classes with it.
- Buttons inside Filters, Phone Input and the Sidebar rail have `type="button"`, so they no longer submit a surrounding form.
- `FieldError` drops duplicate messages, and renders nothing when no error has a message.
- Filters applies `selectedOptionsClassName` to the selected-option icons in every select field, not only some. The check mark on a selected option is the foreground color in every option list.
- Context values in Chart, Filters, Number Input, Radio Group, Switch, Tabs and Toggle Group are memoized, so consumers re-render less.
- Renamed `CustomTooltipProps` to `ChartTooltipContentProps` and `SideMenuSubProps` to `SidebarMenuSubProps`. The old names remain as deprecated aliases.
