# ControlButton

Compact 32px control for in-product toolbars, report headers and filter bars — the place a report picker or "Funnels ▾" menu sits. Not a call to action: use `Button` for that. Garnett Medium 12px, 4px corners, 16px icon.

Layouts (Figma 10 ControlButton):
- **Icon + label** — `icon` and `label`.
- **Icon only** — `icon` with no `label`; pass `aria-label`.
- **Split** — `dropdown`, with or without `icon`. The chevron segment sits behind a 0.5px divider and has its own `onDropdownClick`; each half hovers and presses on its own.

States: default 7% tint → hover 10% → pressed 15% (on dark 10% → 8% → 5%); focus draws a 1px purple outline and the `--focus` glow around the whole control; disabled is 60% opacity.

`icon` takes an inline SVG node (fill="currentColor") or a path such as `assets/icons/product/funnels-fill.svg`, which is drawn as a currentColor mask. Labels are Title Case and short.
