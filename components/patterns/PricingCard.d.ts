/** Pricing plan card with a glass frame: plan, tagline, price, description, CTA, customer logos. */
export interface PricingCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** H6. @default "Growth" */
  planName?: React.ReactNode;
  /** B5 under the plan name. @default "Make your competition sweat" */
  tagline?: React.ReactNode;
  /** H3. @default "Starts at $0" */
  price?: React.ReactNode;
  /** B5 under the price. */
  description?: React.ReactNode;
  /** @default "Get Started" */
  ctaLabel?: string;
  onCtaClick?: React.MouseEventHandler<HTMLButtonElement>;
  /** @default "primary" */
  ctaVariant?: "primary" | "secondary";
  /** @default true */
  showLogos?: boolean;
  /** Single-colour SVGs, painted in the headline colour. @default Coinbase, Zapier, Perplexity */
  logos?: { src: string; alt: string }[];
  /** HTML tag for the plan name. @default "h3" */
  headingTag?: "h2" | "h3" | "h4" | "h5" | "h6";
}
export function PricingCard(props: PricingCardProps): JSX.Element;
