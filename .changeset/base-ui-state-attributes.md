---
'@nerdfish/react': patch
---

Replace Radix-era state selectors that never matched Base UI:

- ContextMenu: open/close animations use `data-open` / `data-closed`, the popup sizes and scales from `--available-height` / `--transform-origin`, and an open submenu trigger is highlighted via `data-popup-open`.
- Sidebar: menu buttons keep their hover style while their dropdown or collapsible is open (`data-popup-open` / `data-panel-open`), and menu actions stay visible while their dropdown is open.
- Filters: the operator trigger is highlighted while its menu is open.
- The `animate-accordion-down` / `animate-accordion-up` utilities animate to Base UI's `--accordion-panel-height`.
