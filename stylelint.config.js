/**
 * Heliograph token guard.
 *
 * Component CSS must use semantic tokens (see CLAUDE.md "Tokens over primitives").
 * This config fails on raw colours, primitive tokens and raw type, radius and
 * spacing values in components/**. Token files (tokens/*.css) are where raw
 * values belong, so they are not linted here.
 *
 * Shorthands (background, border, outline, box-shadow) mix tokens with raw
 * widths and keywords, e.g. `1px solid var(--divider-on-light)`, so they are not
 * forced to be a single token. Any raw colour inside them still fails through
 * color-no-hex, color-named and function-disallowed-list, which apply to every
 * property.
 */
const KEYWORDS = [
  "inherit", "initial", "50%", "unset", "revert", "currentColor", "currentcolor",
  "transparent", "none", "auto", "0", "normal", "fit-content", "max-content", "min-content",
];

module.exports = {
  plugins: ["stylelint-declaration-strict-value"],
  ignoreFiles: ["node_modules/**", "tokens/**"],
  rules: {
    // No raw hex anywhere in component CSS, including inside shorthands.
    "color-no-hex": true,
    // No named colours (red, white…) anywhere, including inside border/outline/background shorthands.
    // Mask gradients use black/white as alpha stops, not visible colour, so masks are exempt.
    "color-named": ["never", { ignoreProperties: ["/^mask/", "/^-webkit-mask/"] }],
    // No raw rgb()/hsl() colours; colours come from tokens.
    "function-disallowed-list": ["rgb", "rgba", "hsl", "hsla"],
    // No primitive tokens in components: use the semantic layer instead.
    "declaration-property-value-disallowed-list": {
      "/.*/": [/var\(--colors-/, /var\(--border-radius-\d/, /var\(--spacing-\d/],
    },
    // Type, colour, radius and spacing properties must be a token (var(...)) or a keyword.
    "scale-unlimited/declaration-strict-value": [
      [
        "/color$/", "fill", "stroke", "background-color",
        "font", "font-size", "font-weight", "line-height", "letter-spacing",
        "border-radius",
        "gap", "row-gap", "column-gap",
        "/^padding/", "/^margin/",
      ],
      {
        ignoreValues: KEYWORDS,
        // calc()/max()/min() built from tokens are fine; raw rgb()/hsl() are caught by function-disallowed-list.
        ignoreFunctions: true,
        expandShorthand: false,
        message: 'Use a Heliograph semantic token for "${property}" instead of "${value}".',
      },
    ],
  },
};
