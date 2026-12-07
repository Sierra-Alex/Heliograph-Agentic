import type { MenuItemProps } from "./MenuItem";
export type DropdownMenuItem = string | (MenuItemProps & { key?: string | number });
/** Panel of MenuItems for a dropdown (nav or select-style list). */
export interface DropdownMenuProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Rows. Strings become plain items; objects take any MenuItem prop (chevron defaults to false here). */
  items?: DropdownMenuItem[];
  /** Accessible name for the menu. @default "Menu" */
  "aria-label"?: string;
}
export function DropdownMenu(props: DropdownMenuProps): JSX.Element;
