/**
 * One feature: an IconTile above or beside a CoreTypeLockups (H6, no buttons).
 * Transparent; the parent section sets the surface. Used by FeatureGrid and FeatureRows.
 */
export interface FeatureItemProps extends React.HTMLAttributes<HTMLDivElement> {
  /** "stacked" puts the icon above the text; "inline" puts it beside. @default "stacked" */
  layout?: "stacked" | "inline";
  /** IconTile glyph: an SVG element or an icon file path. Defaults to the target icon. */
  icon?: React.ReactNode | string;
  /** Pass the parent section's hue. @default "purple" */
  hue?: "purple" | "pool" | "mint" | "lava" | "mustard" | "grass";
  /** @default false */
  onDark?: boolean;
  headline?: string;
  subhead?: string;
  /** HTML heading element; visual size stays H6. @default "h3" */
  headingTag?: "h2" | "h3" | "h4" | "h5" | "h6";
  className?: string;
}
export function FeatureItem(props: FeatureItemProps): JSX.Element;
