Same panel as DropdownMenu, with its own `context-menu` tokens. Rows usually carry a 16px leading icon.

```jsx
<ContextMenu aria-label="Chart actions" items={[
  {label:"Ask AI", header:true, icon:<AiIcon/>},
  {label:"Duplicate", icon:"assets/icons/system/copy.svg"},
  {label:"Delete", icon:"assets/icons/system/trash.svg"},
]} />
```

The component is the panel only: open it from a trigger or `contextmenu` event, position it, and close it on Escape or outside click.
