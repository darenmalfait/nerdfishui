---
'@nerdfish/react': patch
---

Toggle and ToggleGroup: the pressed state is now distinct from hover. Pressed toggles use `bg-inverse/10` (`bg-inverse/15` while hovered); before, pressed and hover shared `bg-background-muted`, so pressing a hovered toggle showed no change. The pressed classes now use the `data-pressed:` form, so a `className` override such as `data-pressed:bg-transparent` reliably replaces them.
