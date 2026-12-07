export type SegmentedOption = string | { label: React.ReactNode; value?: string | number; disabled?: boolean };
/** Row of joined single-select segments (radiogroup). */
export interface SegmentedControllerProps extends Omit<React.HTMLAttributes<HTMLDivElement>,"onChange"|"defaultValue"> {
  /** Segment labels, or objects with label / value / disabled. @default ["Monthly","Annual"] */
  options?: SegmentedOption[];
  /** Controlled selected value. */
  value?: string | number;
  /** Starting value when uncontrolled. Defaults to the first option. */
  defaultValue?: string | number;
  /** Called with the newly selected value. */
  onChange?: (value: string | number) => void;
  /** 8% white segments with 30% white borders for dark surfaces. @default false */
  onDark?: boolean;
  /** Lava border and 20% lava fill on every segment. @default false */
  error?: boolean;
  /** Disables every segment. @default false */
  disabled?: boolean;
  /** Accessible name for the group. @default "Options" */
  "aria-label"?: string;
}
export function SegmentedController(props: SegmentedControllerProps): JSX.Element;
