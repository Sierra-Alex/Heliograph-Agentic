# Link

Inline text link for running copy: body paragraphs, FAQ answers, legal lines and form help text. Garnett Regular B4 (14px), +2% tracking, underlined at rest. Use `NavLink` for navigation rows and `Button variant="tertiary"` for a standalone call to action, not this.

States (Figma 02 Link):
- **Default** — underlined, `--text-on-light-link` / `--text-on-dark-link`.
- **Hover** — underline drops away; colour stays.
- **Pressed** — no underline, 80% opacity (`--alpha-80`).
- **Focus** — 1px `--interactive-border-focus` ring plus the `--focus` glow on a `--surface-default` fill (on dark: `--surface-purple-dark`), 2px radius.
- **Disabled** — underlined at 60% opacity (`--alpha-60`); href removed, not focusable.

Set `onDark` inside dark sections. Link text is sentence case unless it is a short Title Case label under five words.
