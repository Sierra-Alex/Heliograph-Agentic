# FeatureRows

Two columns: a CoreTypeLockups (H3, tag, buttons) on the left and a list of inline FeatureItems on the right, separated by dividers. Stacks vertically at tablet and phone.

## Usage

```jsx
<FeatureRows tagText="Governance" headline="Keep your data trustworthy"
  subhead="Lexicon, data standards and access controls in one place."
  primaryLabel="Get Started" secondaryLabel="Learn More"
  features={[
    { headline: "Lexicon", subhead: "Describe every event and property once." },
    { headline: "Data standards", subhead: "Flag events that break your naming rules." }
  ]} />

<FeatureRows onDark hue="lava" button={false} />
```

## Surfaces

`color` light / default / muted, or `onDark` with `hue`. Dividers use `--divider-on-light` or `--divider-on-dark`.

## Composition

Nests CoreTypeLockups (intro, with its ButtonLockup) and FeatureItem (`layout="inline"`).
