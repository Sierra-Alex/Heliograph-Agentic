/** 36px number field with a decrement / increment stepper. */
export interface NumberInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>,"type"|"value"|"defaultValue"|"onChange"|"min"|"max"|"step"> {
  /** Controlled value. Omit to let the component hold its own state. */
  value?: number | "";
  /** Starting value when uncontrolled. @default 0 */
  defaultValue?: number;
  /** Lower bound. The decrement button disables at it. */
  min?: number;
  /** Upper bound. The increment button disables at it. */
  max?: number;
  /** Amount each step button adds or removes. @default 1 */
  step?: number;
  /** Called with the new number (or "" when the field is cleared). */
  onChange?: (value: number | "") => void;
  /** Lava border on a 20% lava fill. @default false */
  error?: boolean;
  /** Purple border plus a grass check before the stepper. @default false */
  valid?: boolean;
  /** 8% white fill and 30% white border for dark surfaces. @default false */
  onDark?: boolean;
  /** @default "Decrease" */
  decrementLabel?: string;
  /** @default "Increase" */
  incrementLabel?: string;
}
export function NumberInput(props: NumberInputProps): JSX.Element;
