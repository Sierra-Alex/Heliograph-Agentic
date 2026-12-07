Grid card — three across on desktop. 6px outer padding, 16px image radius, 24px content padding, sm buttons.

```jsx
<SmResourceCard color="gray" tagText="Blog" headline="Retention, explained" />
```

## Composition

Nests CoreTypeLockups (H6, which picks sm buttons) for the text block, and ImageRatio for the placeholder image. Restyle through those components, not by re-creating their markup.
