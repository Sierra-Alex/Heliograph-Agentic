/**
 * Centred CoreTypeLockups (H3, tag) over a grid of FeatureItems (IconTile + H6).
 * Three columns by default (max four); two at tablet, one at phone.
 */
export interface Feature {
  /** IconTile glyph: an SVG element or an icon file path. Defaults to the target icon. */
  icon?: React.ReactNode | string;
  headline: string;
  subhead?: string;
}
export interface FeatureGridProps extends Omit<React.HTMLAttributes<HTMLElement>, "color"> {
  /** Neutral page surface, used when onDark is false. @default "default" */
  color?: "light" | "default" | "muted";
  /** Switches to the dark surface for `hue`. @default false */
  onDark?: boolean;
  /** Accent hue: dark surface, headline, Tag and IconTile colour. @default "purple" */
  hue?: "purple" | "pool" | "mint" | "lava" | "mustard" | "grass";
  /** Tag above the headline. Pass "" to hide. @default "Text" */
  tagText?: string;
  headline?: string;
  subhead?: string;
  /** HTML heading element for the section headline. Feature headlines go one level below. @default "h2" */
  headingTag?: "h1" | "h2" | "h3";
  /** @default six placeholder features */
  features?: Feature[];
  /** Columns at desktop sizes, capped at 4. @default 3 */
  columns?: 1 | 2 | 3 | 4;
  /** Breakpoint tier (prop-driven, no media queries). @default "desktop-plus" */
  desktopSize?: "desktop-plus" | "desktop" | "tablet" | "phone";
  className?: string;
}
export function FeatureGrid(props: FeatureGridProps): JSX.Element;
