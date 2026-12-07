/** Static tooltip bubble with arrow. Positioning and show/hide are up to the caller. */
export interface TooltipProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Where the tooltip sits relative to its anchor; the arrow points back at it. @default "top" */
  placement?: "top" | "bottom" | "left" | "right";
  /** White bubble with dark text for dark surfaces. @default false */
  onDark?: boolean;
  /** Tooltip text (or pass children). */
  label?: React.ReactNode;
  /** Give it an id and point the trigger's aria-describedby at it. */
  id?: string;
}
export function Tooltip(props: TooltipProps): JSX.Element;
