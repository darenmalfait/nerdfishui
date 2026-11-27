---
'@nerdfish/react': minor
---

Add a `canvas` color for app-shell backgrounds behind white sheets. It reuses `surface-muted` in light mode and `background-muted` in dark mode, so sheets stay raised in both. The inset Sidebar layout uses it: the sidebar and wrapper sit on the canvas and the inset main area reads as a white sheet.
