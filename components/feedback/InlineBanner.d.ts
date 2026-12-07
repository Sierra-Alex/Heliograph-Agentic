/** Full-width status message with icon, optional headline and body. */
export interface InlineBannerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** information = purple, error = lava, warning = mustard, success = grass. @default "information" */
  status?: "information" | "error" | "warning" | "success";
  /** B4-medium headline. Omit for a body-only banner. */
  headline?: React.ReactNode;
  /** B4 body copy. */
  children?: React.ReactNode;
  /** 20% fill, solid border and pale text for dark surfaces. @default false */
  onDark?: boolean;
  /** Replace the 16px status icon (use currentColor). Pass null to hide it. */
  icon?: React.ReactNode;
  /** Defaults to "alert" for error and "status" otherwise. */
  role?: string;
}
export function InlineBanner(props: InlineBannerProps): JSX.Element;
