/**
 * Compact 32px control for in-product toolbars and report headers, with an
 * optional split chevron segment. Figma: 10 ControlButton (13114:20600).
 */
export interface ControlButtonProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onClick"> {
  /** Text label. Omit it with `icon` set for an icon-only control. */
  label?: React.ReactNode;
  /** 16px icon: an inline SVG node (use fill="currentColor") or an SVG path, which is drawn as a currentColor mask. */
  icon?: React.ReactNode | string;
  /** Add the chevron segment that opens a menu. @default false */
  dropdown?: boolean;
  /** Invert for placement on a dark surface. @default false */
  onDark?: boolean;
  /** 60% opacity and both segments disabled. @default false */
  disabled?: boolean;
  /** Fires from the main segment. */
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  /** Fires from the chevron segment. */
  onDropdownClick?: React.MouseEventHandler<HTMLButtonElement>;
  /** Accessible name for the chevron segment. @default "More options" */
  dropdownLabel?: string;
  /** Accessible name; required in practice for icon-only controls. */
  "aria-label"?: string;
}
export function ControlButton(props: ControlButtonProps): JSX.Element;
