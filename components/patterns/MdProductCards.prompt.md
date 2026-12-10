Product card — 24px outer radius, 8px inner border spacing, 1:1 gradient panel, coloured glow shadow.

```jsx
<ProductCard color="pool" background="gray" headline="Session Replay" />
```

The gradient panel stands in for product imagery. Drop a real screenshot in its place when you have one.

## Composition

Nests CoreTypeLockups (H4, two buttons) for the text block, and ImageRatio for the placeholder image. Restyle through those components, not by re-creating their markup.
