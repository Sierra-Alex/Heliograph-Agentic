# FeatureItem

One feature: an IconTile with a CoreTypeLockups (H6, no buttons). `layout="stacked"` puts the icon above the text (FeatureGrid); `layout="inline"` puts it beside (FeatureRows). Transparent, so the parent section sets the surface.

## Usage

```jsx
<FeatureItem hue="pool" headline="Cohorts" subhead="Group users by what they did and compare them over time." />
<FeatureItem layout="inline" onDark hue="mint" icon="assets/icons/ai.svg" headline="AI insights" subhead="Ask a question and get a chart back." />
```

## Rules

- Pass the section's `hue` and `onDark` through, so the IconTile and headline match the section.
- `headingTag` sets the HTML element only; it should sit one level below the section heading.

## Composition

Nests IconTile and CoreTypeLockups (H6, left). Restyle through those components, not by re-creating their markup.
