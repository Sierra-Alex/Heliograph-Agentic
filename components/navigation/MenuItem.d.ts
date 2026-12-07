/** 28px menu row: optional 16px icon, B5 label, optional chevron. */
export interface MenuItemProps extends React.HTMLAttributes<HTMLElement> {
  /** Row label (or pass children). */
  label?: React.ReactNode;
  /** Medium-weight label for a group header row. @default false */
  header?: boolean;
  /** Trailing chevron (right; down when `active`). Use for rows that open a submenu. @default true */
  chevron?: boolean;
  /** Open/selected row: 7% fill, chevron points down, aria-expanded. @default false */
  active?: boolean;
  /** 60% opacity, not clickable. @default false */
  disabled?: boolean;
  /** 16px leading icon: a node using currentColor, or an SVG URL (drawn as a mask). */
  icon?: React.ReactNode | string;
  /** Renders an <a> instead of a <button>. */
  href?: string;
  onClick?: React.MouseEventHandler<HTMLElement>;
  /** ARIA role. @default "menuitem" */
  role?: string;
}
export function MenuItem(props: MenuItemProps): JSX.Element;
