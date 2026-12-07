Stack of 32px Avatars overlapping by 12px inside a glass pill (20% white fill, 80% white border, pill radius, 4px padding). Add `headline` for social proof copy.

```jsx
<AvatarGroup headline="Used by 9,000+ teams" />
<AvatarGroup />
<AvatarGroup max={5} people={["a.jpg","b.jpg","c.jpg","d.jpg","e.jpg","f.jpg"]} />
```

- Variants map to Figma: Headshots + Headline (`headline`), Headshots (no headline), Overflow (more people than `max`, so the last slot shows "+N").
- Later avatars sit on top of earlier ones.
- The pill is designed for light or image backgrounds; it reads as glass over a gradient or photo.
- Figma's grey drop shadow is left out (Heliograph has no grey shadows), as is its very light background blur. Only the inner white highlight is kept.
- Headline copy follows the voice rules: second person or a plain claim, no exclamation marks.
