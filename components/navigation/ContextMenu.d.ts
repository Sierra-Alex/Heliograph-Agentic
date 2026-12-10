import type { MenuItemProps } from "./MenuItem";
export type ContextMenuItem = string | (MenuItemProps & { key?: string | number });
/** Panel of MenuItems with leading icons, opened from a trigger or right-click. */
export interface ContextMenuProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Rows. Strings become plain items; objects take any MenuItem prop (chevron defaults to false here). */
  items?: ContextMenuItem[];
  /** Accessible name for the menu. @default "Menu" */
  "aria-label"?: string;
}
export function ContextMenu(props: ContextMenuProps): JSX.Element;
