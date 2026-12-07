/** Single-column sign-up form: name, work email, phone, company size, product-updates opt-in. */
export interface CreateAccountFormProps extends React.FormHTMLAttributes<HTMLFormElement> {
  /** Glass frame with purple glow, for hero gradients. @default false */
  framed?: boolean;
  /** @default "Create your account" */
  headline?: React.ReactNode;
  /** @default "Tell us a little about you and your team." */
  subhead?: React.ReactNode;
  /** @default "h2" */
  headingTag?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  /** Company-size segments. @default ["1–50","51–500","501+"] */
  companySizes?: string[];
  /** @default "Create Account" */
  submitLabel?: string;
  /** @default "desktop-plus" */
  desktopSize?: "desktop-plus" | "desktop" | "tablet" | "phone";
}
export function CreateAccountForm(props: CreateAccountFormProps): JSX.Element;
