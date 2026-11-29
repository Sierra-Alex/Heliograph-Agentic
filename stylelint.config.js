/**
 * Heliograph token guard.
 *
 * Component CSS must use semantic tokens (see CLAUDE.md "Tokens over primitives").
 * This config fails on raw colours, primitive colour tokens and raw type, radius,
 * spacing values in components/**. Raw shadow colours are caught by the rgb()/hex rules. Token files (tokens/*.css) are where
 * raw values belong, so they are not linted here.
 */
const KEYWORDS = [
  "inherit", "initial", "50%", "unset", "revert", "currentColor", "currentcolor",
  "transparent", "none", "auto", "0", "normal", "fit-content", "max-content", "min-content",
];

module.exports = {
  plugins: ["stylelint-declaration-strict-value"],
  ignoreFiles: ["node_modules/**", "tokens/**"],
  rules: {
    // No raw hex anywhere in component CSS.
    "color-no-hex": true,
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
