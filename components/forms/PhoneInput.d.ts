/** 36px phone field: country trigger (flag, dial code, chevron), divider, tel input. */
export interface PhoneInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>,"type"> {
  /** Dial code shown in the trigger. @default "+1" */
  dialCode?: string;
  /** 21x14 flag: an image URL or a node. Defaults to the US flag. */
  flag?: string | React.ReactNode;
  /** Country name for the trigger's accessible label. @default "United States" */
  countryLabel?: string;
  /** Shows the trigger's open fill and chevron-up; sets aria-expanded. @default false */
  countryOpen?: boolean;
  /** Called when the country trigger is clicked. Open your own country list from here. */
  onCountryClick?: React.MouseEventHandler<HTMLButtonElement>;
  /** Lava border on a 20% lava fill. @default false */
  error?: boolean;
  /** Purple border plus a grass check icon. @default false */
  valid?: boolean;
  /** 8% white fill and 30% white border for dark surfaces. @default false */
  onDark?: boolean;
}
export function PhoneInput(props: PhoneInputProps): JSX.Element;
