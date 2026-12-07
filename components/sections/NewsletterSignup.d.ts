/**
 * Email signup section: CoreTypeLockups (H4), a TextInput + sm Button row and a legal line.
 * "centered" stacks everything in the middle; "split" adds a 2:1 image on the right.
 */
export interface NewsletterSignupProps extends Omit<React.HTMLAttributes<HTMLElement>, "color" | "onSubmit"> {
  /** @default "centered" */
  layout?: "centered" | "split";
  /** Neutral page surface, used when onDark is false. @default "default" */
  color?: "light" | "default" | "muted";
  /** Switches to the dark surface for `hue`. @default false */
  onDark?: boolean;
  /** Accent hue: dark surface, headline, Tag and IconTile colour. @default "purple" */
  hue?: "purple" | "pool" | "mint" | "lava" | "mustard" | "grass";
  headline?: string;
  subhead?: string;
  /** HTML heading element; visual size stays H4. @default "h2" */
  headingTag?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  /** @default "you@company.com" */
  placeholder?: string;
  /** @default "Sign Up" */
  submitLabel?: string;
  /** Small print under the field. Pass "" to hide. */
  legal?: string;
  /** Called with the entered email on submit. */
  onSubmit?: (email: string) => void;
  /** Replaces the image placeholder in the split layout. */
  children?: React.ReactNode;
  /** Breakpoint tier (prop-driven, no media queries). @default "desktop-plus" */
  desktopSize?: "desktop-plus" | "desktop" | "tablet" | "phone";
  className?: string;
}
export function NewsletterSignup(props: NewsletterSignupProps): JSX.Element;
