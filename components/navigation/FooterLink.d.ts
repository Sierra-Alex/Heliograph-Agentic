/** Dark-surface footer link: B5 label plus a small chevron. */
export interface FooterLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /** @default "#" */
  href?: string;
  /** "default" = text link; "button" = 30% white pill. @default "default" */
  variant?: "default" | "button";
}
export function FooterLink(props: FooterLinkProps): JSX.Element;
