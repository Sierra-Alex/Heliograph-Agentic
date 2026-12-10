/** Two-column billing form: name, email, phone, city, postal code, seats, invoice opt-in. */
export interface BillingDetailsFormProps extends React.FormHTMLAttributes<HTMLFormElement> {
  /** @default false */
  framed?: boolean;
  /** @default "Billing details" */
  headline?: React.ReactNode;
  /** @default "Used on invoices and receipts." */
  subhead?: React.ReactNode;
  /** @default "h2" */
  headingTag?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  /** Starting seat count. @default 1 */
  defaultSeats?: number;
  /** @default "Save Changes" */
  submitLabel?: string;
  /** phone stacks the two columns. @default "desktop-plus" */
  desktopSize?: "desktop-plus" | "desktop" | "tablet" | "phone";
}
export function BillingDetailsForm(props: BillingDetailsFormProps): JSX.Element;
