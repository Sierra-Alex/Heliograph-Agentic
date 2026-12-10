/**
 * Wide product card: text lockup on one side, a square gradient panel on the other.
 */
export interface MdProductCardsProps {
  /** Surface the card sits on. @default "gray" */
  background?: "gray" | "white" | "dark";
  /** Gradient hue for the image panel. @default "purple" */
  color?: "purple" | "pool" | "mint" | "lava" | "mustard" | "grass";
  /** @default true */
  leftAligned?: boolean;
  /** Show hue-tinted drop shadow. @default false */
  shadow?: boolean;
  headline?: string;
  subhead?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
  /** Product screenshot shown on the gradient well. */
  image?: string;
  imageAlt?: string;
  className?: string;
}
export function MdProductCards(props: MdProductCardsProps): JSX.Element;
