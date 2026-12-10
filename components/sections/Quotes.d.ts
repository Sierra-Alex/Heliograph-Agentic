/** Customer quote carousel, optionally beside a video panel. Figma: Video & Quote Carousel (node 127:16159). */
export interface QuotesProps extends React.HTMLAttributes<HTMLElement> {
  /** Accent hue. @default "purple" */
  color?: "purple" | "pool" | "mint" | "lava" | "mustard" | "grass";
  /** Page surface. @default "dark" */
  pageBackground?: "light" | "standard" | "muted" | "dark";
  quotes?: { quote: string; name: string; role?: string; /** Customer logo shown as this quote's selector. */ logo?: string; company?: string }[];
  /** Index shown on first render. @default 0 */
  active?: number;
  /** Placeholder selector count when no quote has a `logo`. @default 3 */
  logoCount?: number;
  onSelect?: (index: number) => void;
  /** Video or image panel beside the quote. */
  children?: React.ReactNode;
  /** @default "desktop-plus" */
  desktopSize?: "desktop-plus" | "desktop" | "tablet" | "phone";
}
export function Quotes(props: QuotesProps): JSX.Element;
