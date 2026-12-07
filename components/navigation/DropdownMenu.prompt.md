White panel (1px #eaeaea border, 4px radius, 8px padding, soft navy shadow) holding a stack of MenuItems. `role="menu"`; arrow keys, Home and End move focus between rows.

```jsx
<DropdownMenu aria-label="Product" items={[
  {label:"Product", header:true},
  {label:"Analytics", href:"/analytics"},
  {label:"Session Replay", href:"/replay"},
  {label:"Experiments", chevron:true},
]} />
```

The component is the panel only. Position it and toggle it from your trigger (for example a ControlButton with `dropdown`), and close it on Escape or outside click.
