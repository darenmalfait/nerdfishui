---
'@nerdfish/react': minor
---

Softer interaction styling and a segmented tabs variant.

- Menus (DropdownMenu, ContextMenu, Select, Combobox, Command): the highlighted item is a soft `bg-state-selected` fill with regular text, instead of an inverted dark bar. Open submenu triggers use the same style.
- NavigationMenu: hover, active and open states use `bg-state-hover`, `bg-state-selected` and `bg-state-active`.
- Card rests on `shadow-hairline` (was `shadow-raised`), leaning on its hairline border.
- Tabs: new `variant="segmented"`: a white group with a hairline border and raised shadow, where the selected tab is a soft fill instead of a white pill. It shares the default variant's sizes and pill shape.
