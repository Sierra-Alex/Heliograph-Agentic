/** Shared shell for the form patterns: white 16px card inside 8px border spacing. */
export interface FormCardProps extends React.FormHTMLAttributes<HTMLFormElement> {
  /** card = stacked intro, fields and actions. modal = header with close, dividers, footer. @default "card" */
  variant?: "card" | "modal";
  /** Translucent glass border with a purple glow, for hero gradients. @default false */
  framed?: boolean;
  /** Max width: sm 458px, md 498px, lg 738px (outer frame included). @default "md" */
  size?: "sm" | "md" | "lg";
  /** H6 title. */
  headline?: React.ReactNode;
  /** B4 description under the title. */
  subhead?: React.ReactNode;
  /** HTML tag for the title; follows page order, not visual size. @default "h2" */
  headingTag?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  /** Content above the intro (card variant), e.g. a progress block. */
  header?: React.ReactNode;
  /** Buttons row. */
  actions?: React.ReactNode;
  /** Rule above the actions (card variant). @default false */
  actionsDivider?: boolean;
  /** Modal variant: shows the close button and calls this when clicked. */
  onClose?: () => void;
  /** @default "Close" */
  closeLabel?: string;
  /** phone tightens padding and stacks FormRow. @default "desktop-plus" */
  desktopSize?: "desktop-plus" | "desktop" | "tablet" | "phone";
  children?: React.ReactNode;
}
export function FormCard(props: FormCardProps): JSX.Element;

/** B5-medium label, one control, optional B5 hint. Links label and hint to the control. */
export interface FormFieldProps {
  label: React.ReactNode;
  hint?: React.ReactNode;
  /** Set for multi-input controls (SegmentedController); labels via aria-labelledby. @default false */
  group?: boolean;
  children: React.ReactElement;
  className?: string;
}
export function FormField(props: FormFieldProps): JSX.Element;

/** Checkbox or Radio with B5 text beside it. */
export interface FormChoiceProps {
  control: React.ReactElement;
  children: React.ReactNode;
  className?: string;
}
export function FormChoice(props: FormChoiceProps): JSX.Element;

/** Title and description on the left, a Toggle on the right. */
export interface FormSwitchRowProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  control: React.ReactElement;
  className?: string;
}
export function FormSwitchRow(props: FormSwitchRowProps): JSX.Element;

/** Two fields side by side; one column at phone. */
export function FormRow(props: { children: React.ReactNode; className?: string }): JSX.Element;
