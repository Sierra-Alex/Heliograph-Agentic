/** Notification card: tinted icon tile, headline, subhead, optional close. */
export interface ToastProps extends React.HTMLAttributes<HTMLDivElement> {
  /** information = purple, error = lava, warning = mustard, success = grass. @default "information" */
  status?: "information" | "error" | "warning" | "success";
  /** B4-medium headline. */
  headline?: React.ReactNode;
  /** B4 subhead. */
  children?: React.ReactNode;
  /** 20% fill, solid border and pale text for dark surfaces. @default false */
  onDark?: boolean;
  /** Replace the 16px status icon (use currentColor). Pass null to hide it. */
  icon?: React.ReactNode;
  /** Shows the close button and is called when it is pressed. */
  onClose?: React.MouseEventHandler<HTMLButtonElement>;
  /** Accessible label for the close button. @default "Dismiss" */
  closeLabel?: string;
  /** Defaults to "alert" for error and "status" otherwise. */
  role?: string;
}
export function Toast(props: ToastProps): JSX.Element;
