# NewsletterSignup

Email signup section. A CoreTypeLockups (H4, no tag or buttons), then a TextInput and sm primary Button on one row, then a B5 legal line.

- `layout="centered"`: lockup and field centred, field max 440px.
- `layout="split"`: lockup and field on the left, a 2:1 ImageRatio (or `children`) on the right. Stacks at tablet and phone.

## Usage

```jsx
<NewsletterSignup headline="Get the monthly product digest" subhead="One email with new guides, templates and releases." onSubmit={email => subscribe(email)} />

<NewsletterSignup layout="split" onDark hue="pool" desktopSize="tablet">
  <img src="assets/images/newsletter.jpg" alt="" />
</NewsletterSignup>
```

## Surfaces

`color` picks `--surface-light`, `--surface-default` or `--surface-muted`. `onDark` switches to `--surface-{hue}-dark`; the lockup, input and button switch to their on-dark styles and the legal line uses `--text-on-dark-body`.

## Responsive

Vertical padding is `--stack-section-inner` (64px), `--stack-section-md` at phone. At phone the input and button stack.

## Composition

Nests CoreTypeLockups, TextInput, Button and ImageRatio. The input has a visually hidden "Email address" label and points at the legal line with `aria-describedby`.
