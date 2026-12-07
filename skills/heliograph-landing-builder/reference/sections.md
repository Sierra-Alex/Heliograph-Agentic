# Allowed sections

The **only** building blocks a landing page may use. Plain names are what the person sees; component names go in the spec. Prop contracts are read live from `components/sections/*.d.ts` by the builder, and anything not listed there is rejected.

The builder always sets: `desktopSize` / `viewport` (from the visitor's screen width), `children` (from `media`), the hue prop (from page `hue`, if not given), logo paths.

## Top of page

| Plain name | Component | Settable props | Notes |
|---|---|---|---|
| Full Mixpanel menu | `FullTopNav` | `links` | Already included inside both heroes. Use alone only if the hero has `includeNav:false`. |
| Simple top bar | `LimitedTopNav` | `desktopSize` (button set: `login-primary-secondary` · `primary-secondary` · `primary` · `empty`), `primaryLabel`, `secondaryLabel` | `desktopSize` here means *which buttons*, not screen size. Set the hero's `includeNav:false` when using this. |
| Big centred opening | `LgHero` | `color`, `gradientStyle` (`simple`·`sliced`), `headline`, `subhead`, `includeNav` | Needs `media`. Buttons are fixed "Get Started" / "Learn More". `logos[{src,alt}]` fills the logo strip (files in `assets/customer-logos/`). Renders the page `<h1>`. |
| Compact opening | `SmHero` | `color`, `gradientStyle`, `tagText`, `headline`, `subhead`, `includeNav` | Needs `media`. Buttons are fixed "Get Started" / "Learn More". Headline is `<h2>`, so the page has no `<h1>`. |

**Exactly one hero per page.**

## Middle of page

| Plain name | Component | Settable props | Notes |
|---|---|---|---|
| Feature rows | `ZLayout` | `color`, `imagePosition` (`left`·`right`), `pageBackground`, `tagText`, `headline`, `subhead` | Stack 2–4, alternating `imagePosition`. Give each `media`. Buttons are fixed "Get Started" / "Learn More". |
| Big product showcase | `LgProductSection` | `headline`, `subhead`, `headlineLayout` (`centered`·`horizontal`), `color`, `pageBackground`, `subTextBlocks` (0–3), `blocks`, `tagText`, `primaryLabel`, `secondaryLabel` | Wide 2:1 panel; `agent-panel` spot suits it. |
| Feature card list | `MdProductCardLockup` | `color`, `pageBackground`, `headline`, `subhead`, `cards[{headline,subhead,primaryLabel,secondaryLabel}]` (3–5) | Sticky headline beside stacked cards. Header buttons fixed "Get Started" / "Learn More". |
| Single product card | `LgProductCard` | `color` (`light`·`default`·`muted`), `onDark`, `hue`, `shadow`, `imagePosition`, `tagText`, `headline`, `subhead`, `primaryLabel`, `secondaryLabel` | Only section using the color/onDark/hue pattern. |
| Image + bullet list | `LgContentCallout` | `color`, `pageBackground`, `imagePosition`, `content:"bullets"`, `tagText`, `headline`, `subhead`, `ctaLabel`, `secondaryLabel`, `items` | **Only `content:"bullets"` is usable.** |
| Video | `VideoLockup` | `color`, `pageBackground`, `includeHeadline`, `tagText`, `headline`, `subhead`, `primaryLabel`, `secondaryLabel` | `media`: `embed` (YouTube/Vimeo) or `video` file. |
| Numbers | `StatLockup` | `color`, `pageBackground`, `numberOfStats` (2–4), `stats[{value,suffix,description}]`, `addHeadline`, `tagText`, `headline`, `subhead`, `primaryLabel`, `secondaryLabel` | Real, sourced numbers only. |
| Customer quotes | `Quotes` | `color`, `pageBackground`, `quotes[{quote,name,role,logo,company}]`, `logoCount` | Approved quotes only. Give each quote a `logo` so the selectors show customer logos. |
| FAQs | `FAQs` | `title`, `items[{question,answer}]`, `color`, `pageBackground`, `defaultOpen` | Questions may end in "?". |

`pageBackground`: `light` · `standard` · `muted` · `dark`. Suggest alternating light/muted with at most one dark block between hero and footer.

## Bottom of page

| Plain name | Component | Settable props | Notes |
|---|---|---|---|
| Footer | `Footer` | `color`, `includeCta`, `fullNav`, `ctaHeadline`, `ctaSubhead` | Always last. Link columns are fixed. CTA buttons fixed "Get Started" / "Learn More". |

## Media (`media` on a section)

| Plain name | Spec |
|---|---|
| Analytics chart | `{"spot":"analytics"}` |
| Experiments | `{"spot":"experiments"}` |
| Metric Trees | `{"spot":"metric-trees"}` |
| Session Replay | `{"spot":"session-replay"}` |
| Mixpanel AI agent panel (wide) | `{"spot":"agent-panel"}` |
| Their own image | `{"image":"file.png","alt":"…"}` |
| Their own video | `{"video":"file.mp4"}` or `{"embed":"https://www.youtube.com/embed/…"}` |

## Blocked: in the system but not usable yet

These render copy the author can't replace, so they would ship placeholder text. The builder rejects them.

| What | Why |
|---|---|
| `SmContentCardLockup` (small card grid) | every card shows fixed "Click Me" buttons |
| `LgContentCallout` `content:"quote"` | fixed lorem-ipsum quote and "Full Name - Job Title" |
| `LgContentCallout` `content:"form"` | fixed "Click Me" submit button |
| `LgContentCallout` `content:"stats"` | fixed "00 X" stat |
| `LgContentCallout` `content:"logos"` | grey placeholder logos |

## Not in the system (decline + log)

Event details / agenda / speakers · pricing or plan comparison · standalone form or hero with form · logo wall · "how it works" steps · long-form text · custom hero / footer button text · custom quote logos · custom footer links · a button in the full menu.

## Known gaps (tell the person when they affect their page)

- Heroes' and ZLayout's buttons are fixed "Get Started" / "Learn More".
- `SmHero` produces no `<h1>`. Sections don't pass `headingTag` through, so heading order can't be corrected.
- `assets/customer-logos/yelp-*.svg` are referenced by the bundle but missing from the repo.
