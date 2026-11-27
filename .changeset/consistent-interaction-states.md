---
'@nerdfish/react': patch
---

Hover, pressed and active backgrounds use the state tokens everywhere a component is transparent at rest: Item links, Toggle hover, Accordion triggers, DatePicker presets, the Combobox chip remove button, Filters, Sidebar menu buttons (hover, pressed, active, open) and the Tabs `button` variant's selected tab. They replace a mix of `bg-background-muted`, `bg-background-muted/10–60` and `bg-inverse/10–20`, so every hover is the same `bg-state-hover` tint and every selected item the same `bg-state-selected` tint. Components with an opaque resting fill (bubbles, attachment, input-backed triggers) keep their opaque hover.
