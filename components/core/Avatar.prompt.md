32px circular headshot with a 1px inside white ring. Set `count` to render the "+N" overflow chip (grey fill, B5 text) used at the end of an AvatarGroup.

```jsx
<Avatar src="assets/avatars/headshot-2.jpg" alt="Priya Shah" />
<Avatar count={4} />
```

- Images are cropped with `object-fit: cover`, so any aspect ratio works.
- Use `alt=""` when the person's name is already visible beside the avatar.
- The chip text is centred in the full 32px circle, so "+10" to "+99" fit (Figma's fixed 16px text box would clip them).
- For stacked avatars use AvatarGroup.
