/** Infinite-scrolling customer logo strip with edge mask. */
export interface LogoCarouselProps {
  /** @default true */
  includeHeadline?: boolean;
  headline?: string;
  /** @default false */
  onDark?: boolean;
  /** tight caps the row at 960px. @default "full" */
  size?: "full" | "tight";
  /** Vertical padding: lg = 80px, sm = 40px. @default "lg" */
  stackSizing?: "lg" | "sm";
  /** Number of placeholder slots when `logos` is not set. @default 11 */
  logoCount?: number;
  /** Customer logos to scroll. Single-colour SVGs; painted in the surface's logo colour (gray-10 on light). Overrides `logoCount`. */
  logos?: { src: string; alt: string }[];
  className?: string;
}
export function LogoCarousel(props: LogoCarouselProps): JSX.Element;
