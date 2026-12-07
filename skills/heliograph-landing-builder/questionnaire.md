# Landing Page Questionnaire — v0.3

> Draft for the `heliograph-landing-builder` skill. The person filling this in never needs to know component names. Each question carries a hidden **→ maps to** note so the skill knows which Heliograph section and props the answer drives.
>
> Rule for the skill: **only Heliograph sections and patterns can be used.** Only offer options that exist in the system. If someone asks for something that isn't there, the skill tells them it isn't available in Heliograph and asks them to choose from the existing blocks instead. It never invents a layout, never builds a custom section, and never quietly substitutes one. See "Not available" at the bottom.

---

## Part 1 — About the page

**1.1 What is this page for?** (pick one)
- Get people to request a demo or talk to sales
- Launch or explain a product or feature
- Promote a campaign, report or piece of content
- Something else (describe it)

→ picks a starting **page recipe** (Part 6).

**1.2 Do you already have copy for this page?**
- **Yes — it's in a Google Doc** → paste the link
- **Yes — it's in Notion** → paste the link
- **Yes — I'll upload a file** (.docx, .pdf, .md or .txt)
- **Partly** → share what you have; the skill drafts the rest for you to approve
- **No** → the skill drafts all copy from your answers below for you to approve

→ The skill reads the source, maps each piece of copy to a section, and shows you the mapping before building. Anything that doesn't fit a Heliograph section is flagged, not forced in. Copy is checked against the voice rules (see bottom) and any changes are shown to you, never made silently.

*If you supplied full copy, the skill skips the copy questions in Parts 2–4 (headline, supporting line, card text, etc.) and only asks about layout.*

**1.3 What's the one thing you want a visitor to do?** e.g. "Book a demo", "Start free", "Download the report".
→ becomes the primary button label everywhere it appears (Title Case, under 5 words). *Not applied to hero, feature-row or footer buttons: those are fixed "Get Started" / "Learn More" in the system today.*

**1.4 Is there a second, softer action?** e.g. "Learn More", "Watch Video". Or "No".
→ secondary button label; `includeSecondary` / `secondaryLabel`.

**1.5 Which colour should the page use?**
Purple (default — used if you skip this) · Pool · Mint · Lava · Mustard · Grass
→ `color` / `hue` on every section; Tags inherit it automatically. Defaults to `"purple"` when unanswered.

**1.6 Should the whole page use one colour, or can sections vary?**
- One colour throughout (recommended)
- Different colours per section (you'll be asked per section)

---

## Part 2 — Top of the page

**2.1 What navigation should sit at the top?**
- Full Mixpanel menu (Platform, Solutions, Resources, Pricing) → `FullTopNav`
- Just the logo and a button or two — keeps people focused on this page → `LimitedTopNav`
- No navigation

**2.2 How big should the opening (hero) be?**
- **Big and centred** — headline in the middle, customer logos underneath, large product image below. Best for launches. → `LgHero`
- **Compact, side-by-side** — headline on the left, square image on the right. Best for focused campaign pages. → `SmHero`

**2.3 Background style for the hero?**
- Smooth gradient → `gradientStyle="simple"`
- Stepped columns → `gradientStyle="sliced"`

**2.4 Headline** — one line, one claim, no full stop.
**2.5 Supporting line** — one or two sentences explaining *how* it works.
**2.6 Small label above the headline?** (compact hero only) e.g. "Session Replay" → `tagText`
**2.7 Hero image** — which product image or screenshot? Options from the library: Analytics, Experiments, Metric Trees, Session Replay, Mixpanel AI agent panel (wide, best in the big opening), or "I'll provide one".
→ `media` on the hero (`spot` or `image`).

---

## Part 3 — The middle of the page

Tick every block you want, then put them in order. Each block asks a few follow-up questions.

| ✓ | Block (plain name) | What it looks like | → maps to |
|---|---|---|---|
| ☐ | **Feature rows** | Text on one side, image on the other. Stack 2–4 and they zigzag. | `ZLayout` ×n, alternate `imagePosition` |
| ☐ | **Big product showcase** | Headline above one wide image, with up to 3 short captions below. | `LgProductSection` |
| ☐ | **Feature card list** | Headline that stays put while 3–5 cards scroll beside it. | `MdProductCardLockup` |
| ☐ | **Single product card** | One large card: text one side, image the other. | `LgProductCard` |
| ☐ | **Image + bullet list** | Image beside a headline and a short bullet list. | `LgContentCallout content="bullets"` |
| ☐ | **Video** | Large 16:9 video with an optional headline. | `VideoLockup` |
| ☐ | **Numbers / proof points** | 2–4 big stats, e.g. "40% faster". | `StatLockup` |
| ☐ | **Customer quotes** | Rotating quotes, optionally beside a video. ⚠ Logo selectors show as empty boxes for now. | `Quotes` |
| ☐ | **FAQs** | Expandable question-and-answer list. | `FAQs` |

### Follow-ups per block

**Feature rows** — How many (2–4)? For each: label, headline, one-sentence description, image.

**Big product showcase** — Headline centred, or headline left with button right? How many captions under the image (0–3)? Text for each.

**Feature card list** — 3, 4 or 5 cards? For each: headline, one line, and two button labels.

**Single product card** — Image left or right? Label, headline, description, button text. Coloured glow under the card? (yes/no → `shadow`)

**Image + bullet list** — Image left or right? 2–5 bullet points. Button text?

**Video** — Video link or file? Headline above it (yes/no)?

**Numbers** — 2, 3 or 4 stats? For each: number, unit (e.g. "%", "x", "M+"), one-line description. Source for each number? Headline above (yes/no)?

**Customer quotes** — 1–3 quotes, each with quote, name, role, company. Must be approved, real customer quotes. Video beside it (yes/no)?

**FAQs** — List of questions and answers. Should the first one start open?

### Background for each block
For every block: **light**, **standard**, **muted** or **dark**?
→ `pageBackground` (or `color` + `onDark` for `LgProductCard`). The skill suggests alternating light/muted with one dark block for rhythm.

---

## Part 4 — Bottom of the page

**4.1 Closing call to action** — headline and one line above the footer, or no closing CTA?
→ `Footer includeCta`, `ctaHeadline`, `ctaSubhead`.

**4.2 Footer size**
- Full Mixpanel footer with all link columns → `fullNav`
- Logo and CTA only

---

## Part 5 — Before we build

**5.1 Which screen sizes must you review?** All four are always built (desktop-plus, desktop, tablet, phone). This just tells the skill which to show you first.
**5.2 Who signs off on copy?**
**5.3 Is everything on this page real and approved?** (quotes, stats, logos). Placeholder text is never shipped.
**5.4 Delivery** — not a question; always both:
- a single self-contained **HTML file** (tokens, component CSS and Garnett bundled in)
- a private **preview link** to the same page, shareable when the person chooses

---

## Part 6 — Starting recipes (the skill pre-fills, the person adjusts)

| Goal | Default order |
|---|---|
| Demo / sales | LimitedTopNav → SmHero → StatLockup → ZLayout ×3 → Quotes → FAQs → Footer (CTA) |
| Product launch | LgHero (includes full menu) → LgProductSection → ZLayout ×2 → VideoLockup → StatLockup → Footer |
| Campaign / content | LimitedTopNav → SmHero → LgContentCallout (bullets) → LgProductCard → FAQs → Footer (CTA) |

---

## Rules the skill applies silently (person never sees)

- One `<h1>` (the hero); every later section headline is `<h2>`, cards `<h3>`
- Tags always match their section's colour
- Max 4 cards in a row
- Copy checks: no exclamation marks, no rhetorical questions, no "unlock / supercharge / revolutionise", no emoji, "Mixpanel" capitalised, buttons Title Case
- Every section built at all four breakpoints

---

## Not available (the skill declines these)

If someone asks for any of these, the skill replies along the lines of "That isn't part of the Heliograph design system yet, so I can't add it. Here are the blocks you can use: …" It then logs the request so the system owners can see what's being asked for.

- Event or webinar details (date, agenda, speakers)
- Pricing tables or plan comparisons
- Any form (the form option inside "Image + extra content" shows a fixed "Click Me" button)
- A logo wall (the logo option shows grey placeholder logos)
- A small card grid (cards show fixed "Click Me" buttons)
- A "how it works" steps section
- Long-form or plain text blocks
- Custom hero button text, custom quote logos, custom footer links, a button in the full navigation (these settings don't exist yet)
