---
'@nerdfish/react': patch
---

`Combobox` passes its item type through to `value`, `onValueChange`, `filter` and the other item callbacks, instead of typing them as `unknown`.
