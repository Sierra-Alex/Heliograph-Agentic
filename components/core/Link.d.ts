/** Inline text link for body copy, FAQ answers and legal lines. Figma: 02 Link (382:31108). */
export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /** @default "#" */
  href?: string;
  /** Switch to the on-dark link colour and purple-dark focus fill. @default false */
  onDark?: boolean;
  /** 60% opacity, removes href, blocks clicks and keyboard focus. @default false */
  disabled?: boolean;
}
export function Link(props: LinkProps): JSX.Element;
