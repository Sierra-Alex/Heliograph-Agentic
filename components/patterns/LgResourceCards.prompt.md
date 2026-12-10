Full-width resource / feature card. Light variants (gray, white) use a bordered surface; the six hue variants use the dark card gradient.

```jsx
<ResourceCard color="purple" imagePosition="left" alignment="left" headline="Read the guide" />
```

## Composition

Nests CoreTypeLockups (H4, tag, single primary button) for the text block, and ImageRatio for the placeholder image. Restyle through those components, not by re-creating their markup.
