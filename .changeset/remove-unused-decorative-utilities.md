---
'@nerdfish/react': major
'@nerdfish/utils': patch
---

Remove unused decorative utilities.

- `animate-shake`, `animate-pop`, `animate-rubber`, `animate-squeeze`, `animate-loader` and `animate-loader-inner`, with their keyframes. No component used them.
- `bg-blurred`.

`cn` (`@nerdfish/utils`) no longer lists the removed animation names.

See the v3 migration guide for replacements.
