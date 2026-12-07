/** 48x48 tinted tile holding a 24px icon. Decorative unless `label` is set. */
export interface IconTileProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Hue. Match the section's hue. @default "purple" */
  color?: "purple" | "pool" | "mint" | "lava" | "mustard" | "grass";
  /** Opaque light tint for dark surfaces. @default false */
  onDark?: boolean;
  /** 24px icon: a node using fill="currentColor", or an SVG URL (drawn as a mask). Defaults to the Target icon. */
  icon?: React.ReactNode | string;
  /** Accessible name. Omit for decorative tiles (hidden from assistive tech). */
  label?: string;
}
export function IconTile(props: IconTileProps): JSX.Element;
