---
'@nerdfish/react': patch
---

Filters and Slider import their sibling components (Command, Dropdown Menu, Popover, Switch, Tooltip) by relative path instead of through `@nerdfish/react/*`, so the built package no longer imports itself.
