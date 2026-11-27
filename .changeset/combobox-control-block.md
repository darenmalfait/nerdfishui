---
'@nerdfish/react': patch
---

Combobox: the chevron and clear button sit at the end of the input again. `ComboboxControl` was an inline `span` around a block-level input, so their `end-*` position was measured from the start of the line.
