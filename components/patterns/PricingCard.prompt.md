Pricing plan card (Figma PricingCard, 13283:3362). It sits on a hero gradient: a translucent glass frame holds a #fafafa card body.

```jsx
<PricingCard />
<PricingCard planName="Enterprise" tagline="Security and scale for large teams" price="Custom" ctaLabel="Contact Sales" showLogos={false} />
```

- Body gaps: plan to offer 64px (`--inset-pricing-card-body-gap`), price to description 16px, offer to button 24px, offer to logos 40px.
- Plan name is H6 and the price is H3 (36px, negative-2 tracking). The tagline and description are B5.
- Logos are 79x23 and 12px apart. They paint through a CSS mask in `--text-on-light-headline`, so any single-colour SVG works.
- Max width 370px. Put several in a row of up to four.
- Figma's button label is "Click Me" placeholder copy. The default is "Get Started".
