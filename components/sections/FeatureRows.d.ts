/**
 * CoreTypeLockups (H3, tag, buttons) on the left and a divided list of inline
 * FeatureItems (IconTile beside H6) on the right. Stacks from tablet down.
 */
export interface Feature {
  /** IconTile glyph: an SVG element or an icon file path. Defaults to the target icon. */
  icon?: React.ReactNode | string;
  headline: string;
  subhead?: string;
}
export interface FeatureRowsProps extends Omit<React.HTMLAttributes<HTMLElement>, "color"> {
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
  /** Show the button row. @default true */
  button?: boolean;
  /** @default true */
  includeSecondary?: boolean;
  primaryLabel?: string;
  secondaryLabel?: string;
  /** @default four placeholder features */
  features?: Feature[];
  /** Breakpoint tier (prop-driven, no media queries). @default "desktop-plus" */
  desktopSize?: "desktop-plus" | "desktop" | "tablet" | "phone";
  className?: string;
}
export function FeatureRows(props: FeatureRowsProps): JSX.Element;
