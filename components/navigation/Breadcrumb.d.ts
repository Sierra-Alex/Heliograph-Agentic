export interface BreadcrumbItem {
  label: React.ReactNode;
  /** Link target. Items without href (and the current item) render as plain text. */
  href?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  /** Marks the current page (80%, aria-current). Defaults to the last item. */
  current?: boolean;
  /** A step not reached yet (60%, not a link). */
  upcoming?: boolean;
}
/** Trail of B5 links separated by 16px chevrons. */
export interface BreadcrumbProps extends React.HTMLAttributes<HTMLElement> {
  /** Items in order, first = root. Strings are plain labels. */
  items: (BreadcrumbItem | string)[];
  /** Collapse the middle into "…" when there are more items than this (keeps the first and the last maxItems-1). */
  maxItems?: number;
  /** White labels for dark surfaces. @default false */
  onDark?: boolean;
  /** @default "Breadcrumb" */
  "aria-label"?: string;
}
export function Breadcrumb(props: BreadcrumbProps): JSX.Element;
