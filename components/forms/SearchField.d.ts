/** 36px search field. Same shell and states as TextInput, with type="search". */
export interface SearchFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>,"type"> {
  /** Lava border on a 20% lava fill. @default false */
  error?: boolean;
  /** Purple border plus a grass check icon. @default false */
  valid?: boolean;
  /** 8% white fill and 30% white border for dark surfaces. @default false */
  onDark?: boolean;
  /** @default "Search" */
  placeholder?: string;
}
export function SearchField(props: SearchFieldProps): JSX.Element;
