Short hint bubble: near-black with light B5 text on light surfaces, white with dark text on dark ones. 8/16 padding, 4px radius, rounded arrow pointing back at the anchor.

```jsx
<Tooltip id="tip-export" label="Export as CSV" />
<Tooltip placement="right" label="Last 30 days" />
<Tooltip onDark placement="bottom" label="Copied" />
```

- The component draws the bubble only. Position it next to the trigger, show it on hover and focus, hide it on Escape, and set the trigger's `aria-describedby` to the tooltip's `id`.
- Keep it to one short phrase; never put links or buttons inside.
