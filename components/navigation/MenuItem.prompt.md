28px row for DropdownMenu and ContextMenu. B5 label (B5-medium when `header`), optional 16px leading icon, optional 24px chevron that turns down when `active`.

```jsx
<MenuItem label="Reports" />
<MenuItem label="Analytics" header chevron={false} />
<MenuItem label="Funnels" active />
<MenuItem label="Export" icon="assets/icons/product/funnels-fill.svg" chevron={false} />
<MenuItem label="Archived" disabled />
```

States: hover and active get a 7% fill; keyboard focus gets a white fill, 1px purple ring and the glow; disabled drops to 60%. Light surfaces only (no on-dark tokens exist).
