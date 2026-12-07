# Heliograph Quality Check

Run this list before any component, pattern or section ships. Every line is pass or fail. A single fail blocks the work. Fix it or name it in your hand-off as a known gap.

Rules come from `CLAUDE.md`. This file is the checklist form, not a second source of truth: if the two disagree, `CLAUDE.md` wins and this file gets updated.

## How to report

Copy the sections you checked into your hand-off and mark each line:

- `[x]` pass
- `[ ]` fail, with one line on why
- `n/a` the line does not apply, with one line on why (for example, a core control has no `desktopSize`)

Do not mark a line as passed without running the check it names.

---

## 1. Tokens only

- [ ] `npm run lint` passes with zero errors and zero warnings.
- [ ] No `--colors-*`, `--spacing-{n}` or `--border-radius-{n}` primitives in component CSS. Semantic tokens only.
- [ ] No raw hex, `rgb()`, `rgba()`, `hsl()` or named colours. This includes inline `style={{}}` in JSX, which the linter does not see:
  `grep -nE "#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(" components/**/Name.jsx` returns nothing.
- [ ] No hard-coded font sizes, line heights or font weights. Type uses the `font` shorthand token plus its matching `letter-spacing` token.
- [ ] Spacing uses the aliases (8 / 16 / 24 / 32 / 40 / 80 and the `--stack-*` / `--inset-*` semantics). No raw `px` for gap, padding or margin.
- [ ] Radii are the right tier: 4px controls, 16px content and images, 24px cards, 40px page shells, 100px pill buttons.
- [ ] Dark-surface headlines use `--text-on-dark-headline-{hue}`, never `--colors-absolute-white` or another primitive.
- [ ] Any new token is added to `tokens.json` and `tokens/tokens.json`, compiled into `tokens/*.css`, and listed in `library-data.json`.

## 2. Every state

Render each state below and look at it. Do not infer it from the CSS.

### Interaction

- [ ] Default, hover, pressed (`opacity: 0.8`), focus-visible and disabled all render and are distinct.
- [ ] Hover is a fill change, not a colour shift.
- [ ] Focus-visible ring shows on keyboard focus and not on mouse click.
- [ ] Form controls: empty, filled, error and disabled. Error text is linked with `aria-describedby`.
- [ ] Motion matches the spec: buttons 0.4s `cubic-bezier(0.2,0,0.2,1)`, form controls 0.15s, toggles 0.2s. No other ambient animation.

### Surface

- [ ] `color` = `light`, `default` and `muted` each render on their own surface.
- [ ] `onDark` renders, with body text in `--text-on-dark-body`.
- [ ] All six hues render on dark, in order: purple, pool, mint, lava, mustard, grass.
- [ ] Purple is the default when no `hue` or `color` is passed.
- [ ] CSS order is `.x--{color}`, then `.x--on-dark`, then `.x--on-dark.x--{hue}`.
- [ ] Every nested Tag takes the section's `hue`. No Tag colour is hard-coded.
- [ ] Elevation is a coloured glow in the card's hue (`0 40px 36px -48px`, 30–50%). No grey shadows.
- [ ] Pattern CSS has a transparent background. Preview backgrounds live in `section.html`.

### Content

- [ ] Long headline, long body and a missing optional prop (no subhead, no button, no image) all render without breaking.
- [ ] Conditional parts render only when set. No empty wrappers left in the DOM.

### Responsive (sections, heroes, lockups)

- [ ] All four `desktopSize` tiers render: `desktop-plus`, `desktop`, `tablet`, `phone`.
- [ ] Padding steps through the margin tokens (48 / 40 / 32 / 16).
- [ ] Vertical spacing is `--stack-section-lg` at desktop and `--stack-section-md` at phone.
- [ ] Multi-column layouts stack at tablet, not only at phone.
- [ ] Headings step down: H1→H2 at tablet, every heading down one level at phone, H7 floor.
- [ ] `desktopSize` is passed to every nested pattern that needs it.
- [ ] No CSS media queries.
- [ ] No more than four cards per row. More than four wraps.

## 3. Structure and accessibility

- [ ] Built from existing components and patterns. Buttons are `Button` / `ButtonLockup`, headings and subheads are `CoreTypeLockups`, tags are `Tag`. No re-implemented markup with copied CSS.
- [ ] CoreTypeLockups pairings hold: H1–H2 → B3 body, sm gap, lg buttons. H3–H4 → B4, x-sm gap, lg buttons. H5–H6 → B4, x-sm gap, sm buttons.
- [ ] Letter spacing: H1–H3 `negative-2`, H4 `negative-1`, H5–H6 `0`.
- [ ] Heading tag is set by page position through `headingTag` / `as`, not by visual size. Nested headings drop one level.
- [ ] Every input has a label (visible or visually hidden) tied by `htmlFor` / `id`.
- [ ] Images have `alt`. Decorative images and SVGs have `alt=""` or `aria-hidden="true"`.
- [ ] SVG icons use `fill="currentColor"`. No third-party icon sets.
- [ ] Asset paths are relative to the page and overridable by prop (`logoSrc`, `src` and so on).

## 4. Copy

- [ ] Second person. No "we" or "our".
- [ ] No emoji, exclamation marks or rhetorical questions. No "unlock", "supercharge" or "revolutionise".
- [ ] Buttons and links under five words are Title Case. Everything else is sentence case.
- [ ] Mixpanel is capitalised.
- [ ] Headlines are one line and one claim, with no closing period unless the headline already has other punctuation or is two sentences.
- [ ] Subheads are one or two sentences and explain the mechanism.
- [ ] Bacon ipsum is replaced in anything that ships beyond the library.

## 5. Library entry

A component that is not in `index.html` does not exist.

- [ ] Four files exist in the right folder: `Name.jsx`, `Name.css`, `Name.d.ts`, `Name.prompt.md`.
- [ ] `Name.d.ts` lists every prop with its default, with hue unions in the standard order.
- [ ] `Name.prompt.md` covers usage, props and a "Composition" section naming the nested components.
- [ ] `components/components.css` imports `Name.css`.
- [ ] `_ds_bundle.js` contains the module and matches the JSX. `node --check _ds_bundle.js` passes.
- [ ] Bundle loads with no errors: `window.HeliographMixpanelDesignSystem_8500f4.__errors` is `[]` on `index.html`.
- [ ] `library-data.json` has the entry and is valid JSON (`node -e "JSON.parse(require('fs').readFileSync('library-data.json'))"`).
- [ ] `index.html` destructures the component and has a PREVIEW tile showing its main props.
- [ ] Sections are listed in the right `SEC_GROUPS` group.
- [ ] `index-v2.html` gets the same tile and destructuring.
- [ ] The `styles.css` cache version is bumped in `index.html` and `index-v2.html` when CSS changed.
- [ ] `section.html` has preview background rules if the component needs them.
- [ ] `CLAUDE.md` lists the component under its folder.
- [ ] A rule added or changed is appended to `design-guidelines.md` with "NEW-rule".

## 6. Final check

- [ ] Rendered tile compared against the Figma source at each state and breakpoint above.
- [ ] Previews are left-aligned with `transform-origin: top left`. No `justify-content: center`.
- [ ] Stat typography is untouched: H2 value plus B1-medium suffix.
- [ ] `git status` shows only the files this work meant to change.
