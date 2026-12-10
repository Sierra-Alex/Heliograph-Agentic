# FeatureGrid

Centred CoreTypeLockups (H3 with tag) above a grid of FeatureItems: an IconTile above an H6 lockup. Figma "10 Section" (FeatureGrid).

## Usage

```jsx
<FeatureGrid tagText="Platform" headline="Everything you need to answer product questions"
  subhead="Reports, cohorts and AI work from the same event data."
  features={[
    { headline: "Reports", subhead: "Build funnels, flows and retention without SQL." },
    { headline: "Cohorts", subhead: "Group users by behaviour and reuse them anywhere." },
    { headline: "AI insights", subhead: "Ask in plain language and get a chart." }
  ]} />

<FeatureGrid onDark hue="mint" columns={4} />
```

## Layout

- Three columns by default; `columns` caps at 4 (never more than four per row). Extra features wrap to new rows.
- Two columns at tablet, one at phone.
- Row gap `--stack-section-inner` (64px), column gap `--generic-spacing-md`.

## Surfaces

`color` light / default / muted, or `onDark` with `hue` for `--surface-{hue}-dark`. The hue is passed to the Tag, every IconTile and the headlines.

## Composition

Nests CoreTypeLockups (intro) and FeatureItem (IconTile + CoreTypeLockups H6).
