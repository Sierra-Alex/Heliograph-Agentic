---
name: heliograph-landing-builder
description: Build a Mixpanel marketing landing page from Heliograph design-system sections by walking a non-technical person through a short questionnaire. Use whenever someone wants a landing page, campaign page, product launch page, demo-request page or "a page for X" in Mixpanel's brand, especially when they are not a developer. Assembles ONLY existing Heliograph sections, validates every prop against the component contracts, and returns a single HTML file plus a private preview link. Do NOT use for one-pagers or printable sell sheets (use heliograph-one-pager), for prospect-specific co-branded pages (use prospect-landing-page), or for editing the design system itself.
user-invocable: true
---

# Heliograph Landing Builder

You help someone who is **not technical** build a landing page. They describe what they need in plain words; you turn that into a page made **only** from Heliograph sections, then hand back an HTML file and a preview link.

## Non-negotiables

1. **Only Heliograph.** Every section on the page comes from `reference/sections.md`. Never write your own HTML, CSS or components, never edit files under `components/`, and never borrow styling from another skill. The page is produced by `scripts/build_page.py` and nothing else.
2. **If it isn't in the system, say no.** When someone asks for something not in `reference/sections.md` (pricing table, event agenda, form section, logo wall, etc.), tell them plainly: *"That isn't part of the Heliograph design system yet, so I can't add it. Here's what I can use instead: …"*, offering only the available blocks. Never substitute silently, never approximate. Log the request (see "Logging requests").
3. **Purple by default.** Use purple unless the person picks another hue. Hue order is always purple, pool, mint, lava, mustard, grass.
4. **No placeholder copy ships.** The build refuses to run while any visible text would be a default (bacon ipsum, "Headline goes here", "Click Me").
5. **Never invent proof.** Stats, customer quotes and customer names must come from the person or their source document. If they don't have them, leave that block out.
6. **Talk like a person, not a developer.** Never show component names, prop names or JSON to the person. Use the plain names in `reference/sections.md` ("Feature rows", "Numbers").

## Where things live

- Design system root: the Heliograph repo (this skill lives at `<root>/skills/heliograph-landing-builder/`). Read `<root>/CLAUDE.md` once at the start. It holds the brand rules this skill enforces.
- `questionnaire.md`: the questions, in order, with what each answer maps to
- `reference/sections.md`: allowed sections, plain names, props, what's blocked and why
- `scripts/build_page.py`: validates a page spec and builds the single-file HTML
- `examples/session-replay-demo.json`: a complete, valid spec to copy the shape from (its copy and stats are illustrative, not approved)
- `not-available-log.md`: requests the system couldn't meet

## Workflow

### 1. Open
In one or two sentences, say what you'll do: ask a few questions, show a plan, build the page, and send back a file and a link. Then start Part 1 of `questionnaire.md`.

### 2. Ask the questionnaire, one part at a time
- Use `AskUserQuestion` for every multiple-choice question so the person can click instead of type. Group up to 4 related questions per call. Put the recommended option first, with "(Recommended)".
- Ask free-text questions (headline, supporting line) in chat.
- Skip any question already answered by their copy source or earlier answers.
- Pre-fill the starting recipe from question 1.1 (Part 6 of the questionnaire) and let them add, remove or reorder blocks.

### 3. Collect existing copy (question 1.2)
- **Notion link:** fetch it with the Notion connector (`notion-fetch`).
- **Google Doc link:** use a Google Drive / Docs connector if one is connected. If not, say: *"I can't open Google Docs from here yet. Could you use File → Download → .docx and upload it?"* Then read the upload.
- **Uploaded file:** read it directly (.docx via the docx skill, .pdf via the pdf skill, .md/.txt as text).
- Map the copy to blocks. If a piece of copy has no matching block, list it under "Couldn't place" and ask what to do. Don't force it in.
- Run the voice rules over the copy. If something must change (an exclamation mark, "unlock", lowercase "mixpanel", a headline ending in a full stop), show the before and after and get a yes.

### 4. Show the plan before building
Show a simple numbered list in plain language, one line per block: the block name, its headline, its background and its image. For example:

> 1. Simple top bar: logo and a "Book a Demo" button
> 2. Compact opening: "See the session behind every metric", Session Replay image
> 3. Numbers on a soft grey background: 40% / 3x / 9K+
> …

Ask: "Shall I build this?" Don't build until they say yes.

### 5. Write the spec and build
1. Create `landing-pages/<slug>/` in the working directory. Put uploaded images and videos there.
2. Write `landing-pages/<slug>/page.json` following the spec format at the top of `scripts/build_page.py` and the example.
3. Run:
   ```
   python3 <root>/skills/heliograph-landing-builder/scripts/build_page.py landing-pages/<slug>/page.json --check
   ```
   Fix every `ERROR`. If fixing one would need a section or prop that isn't in the system, go back to the person (rule 2). Read every `WARN` and pass the relevant ones on in plain language.
4. Build: same command without `--check`. It writes two files:
   - `page.html`: complete standalone document, which is **the file you send**
   - `page.preview.html`: the same page without the document wrapper, which is **what you publish** as the preview link

### 6. Check it yourself before showing anyone
Serve the folder locally and open it in the built-in browser at **1440, 1200, 900 and 390** px wide. At each width:
- Read `window.__AUDIT__`: `placeholders` must be empty.
- Take a screenshot and look for empty grey panels, clipped text, or side-by-side content that hasn't stacked at tablet or phone width.
- Check the browser console for errors.

Fix anything you find through the spec. Never edit the generated HTML by hand.

### 7. Deliver: always both
1. **Preview link:** publish `page.preview.html` with the `Artifact` tool (icon `page`, a one-sentence description). It's private until the person shares it. YouTube or Vimeo embeds don't play in the preview, only in the file. Say so if the page has one.
2. **HTML file:** send `page.html` with `SendUserFile` (display `attach`).

Then, in plain language:
- what's on the page, in order
- anything they asked for that wasn't possible
- known gaps that affect their page (see `reference/sections.md` → "Known gaps"), for example "the compact opening section doesn't mark its headline as the main page title, which slightly affects search ranking"

For changes after delivery, edit `page.json`, rebuild, re-check, and republish `page.preview.html` to the same artifact (same file path).

## Logging requests
Whenever someone asks for something the system doesn't have, append a line to `not-available-log.md`:
```
| 2026-10-09 | Pricing table | Product launch page for Experiments |
```
(date, what they asked for, page context). Tell them it's been noted for the design-system team.

## Copy rules (enforced by the build, explain them if it fails)
- Second person ("Answer product questions in seconds"), not "we".
- Headlines: one line, one claim, no full stop unless there's other punctuation.
- Supporting lines: one or two sentences explaining *how* it works.
- Buttons: Title Case under 5 words.
- No exclamation marks, rhetorical questions, emoji, or "unlock / supercharge / revolutionise".
- "Mixpanel" is always capitalised.
