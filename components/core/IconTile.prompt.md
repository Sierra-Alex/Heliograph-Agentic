48x48 square, 4px radius, holding a 24px icon. Light: 20% hue tint. Dark: opaque pale hue tint. The icon is always the dark (09) shade of the hue.

```jsx
<IconTile />
<IconTile color="pool" icon="assets/icons/product/funnels-fill.svg" />
<IconTile color="grass" onDark icon={<MySvg />} label="Retention" />
```

- Pass the section's `hue` as `color`, the same way Tags follow their section.
- Icons must use `fill="currentColor"`; the tile sets the colour.
- Decorative by default. Add `label` only when the tile carries meaning on its own.
