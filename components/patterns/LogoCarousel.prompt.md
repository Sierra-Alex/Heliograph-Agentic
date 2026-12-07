Customer logo strip; 36s linear loop, masked at both edges. Logo slots are 112x27 placeholders. Swap in real customer marks when licensed.

```jsx
<LogoCarousel headline="Trusted by 29,000+ paying customers" />
<LogoCarousel color="muted" stackSizing="sm" />
<LogoCarousel onDark hue="pool" size="tight" />
```

- Surfaces follow Figma 03 Logo Carousel (1190:13633): `color` light / default / muted, or `onDark` with a `hue`.
- On dark, the background is `--surface-{hue}-dark` and the headline `--text-on-dark-headline-{hue}`.
- Leave `color` unset to keep the strip transparent, for example inside LgHero's gradient.
