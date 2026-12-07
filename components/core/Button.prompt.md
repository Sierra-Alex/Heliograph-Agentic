Pill button with a trailing arrow that extends on hover — use it for every call to action on marketing surfaces.

```jsx
<Button variant="primary" size="lg">Get Started</Button>
<Button variant="secondary" size="lg">Learn More</Button>
```

- `variant`: primary (solid near-black on light / white on dark), secondary (7% tint), tertiary (transparent, no fill).
- `size`: lg (default) or sm — sm is what the top nav uses.
- `onDark`: flips the fill/text pairing for dark banners and footers.
- Labels are Title Case unless longer than five words. Arrow is always present; do not add your own icon.
- `loading`: swaps the label and arrow for a 16px spinner at the same width and blocks clicks. Primary and secondary only.

States (Figma 01 Button): hover lightens the fill and draws the arrow line; pressed returns primary and secondary to the standard fill with the arrow still extended, and tertiary dims to 80%; focus adds the purple ring; disabled is 60% opacity.
