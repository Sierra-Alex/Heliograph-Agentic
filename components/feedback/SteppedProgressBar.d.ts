/** Row of 40x3 segments showing step progress (e.g. a multi-step form). */
export interface SteppedProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Number of segments. Figma covers 3 to 8. @default 4 */
  steps?: number;
  /** Completed segments, 0 to steps. @default 0 */
  progress?: number;
  /** Light segments for dark surfaces. @default false */
  onDark?: boolean;
  /** Stretch segments to fill the container instead of 40px each. @default false */
  fill?: boolean;
  /** @default "Progress" */
  "aria-label"?: string;
}
export function SteppedProgressBar(props: SteppedProgressBarProps): JSX.Element;
