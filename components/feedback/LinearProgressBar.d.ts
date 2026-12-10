/** 3px progress track with an optional centred percentage label. */
export interface LinearProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Current value. @default 0 */
  value?: number;
  /** Value at 100%. @default 100 */
  max?: number;
  /** Show the label above the track. @default true */
  showLabel?: boolean;
  /** Label text. Defaults to the rounded percentage, e.g. "50%". */
  label?: React.ReactNode;
  /** Light indicator on a 30% white track for dark surfaces. @default false */
  onDark?: boolean;
  /** @default "Progress" */
  "aria-label"?: string;
}
export function LinearProgressBar(props: LinearProgressBarProps): JSX.Element;
