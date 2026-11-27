---
'@nerdfish/utils': minor
---

`cn` now understands the Nerdfish theme scales, so conflicting design-system classes merge like core Tailwind ones: the last one wins. This covers spacing (`bff` … `strangers`, `proximity-*`, `popover*`), radius (`compact`, `base`, `container`, `page`, `popover`, `inner`), durations (`fast-min` … `slow-max`), `ease-standard`, the custom animations, and `nest-radius-*` / `nest-inset-*`.

Before, `cn('p-bff', 'p-friends')` kept both classes and CSS order decided the winner, so a `className` override of padding or radius often had no effect.
