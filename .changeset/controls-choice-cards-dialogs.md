---
'@nerdfish/react': minor
---

Calmer controls, choice cards and rounder dialogs.

- Checkbox and RadioGroupItem: checked is a solid `bg-accent` fill with an `on-accent` mark; unchecked is a white box with a hairline shadow and a `border-strong` hover. Fixes RadioGroupItem's `data-slot`, which read `radio-group-item relative`, and drops a non-existent `text-primary` class.
- FieldLabel wrapping a Field (choice card): checked cards get an accent tint and accent border, using Base UI's `data-checked` (the old `data-[state=checked]` selector never matched). Cards use `rounded-base` and a `bg-state-hover` hover.
- Badge `appearance="muted"`: status text uses `on-{status}-container` for contrast on the tint.
- Button: new `variant="floating"`, a white surface with a hairline border and raised shadow for toolbars over content. Outline and ghost hover use `bg-state-hover`; outline's disabled border uses a real token.
- Dialog and AlertDialog: `rounded-page` corners and `p-casual` padding. Dialog's close button sits at `friends` from the corner and its focus offset uses `surface`.
