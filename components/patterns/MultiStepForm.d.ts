export interface MultiStepFormValues {
  fullName: string; email: string; phone: string;
  workspace: string; city: string; postalCode: string; seats: number | "";
  billing: "monthly" | "annual"; productUpdates: boolean; weeklyDigest: boolean;
}
/** Four-step onboarding wizard: details, workspace, preferences, review. */
export interface MultiStepFormProps extends Omit<React.FormHTMLAttributes<HTMLFormElement>,"onSubmit"> {
  /** @default false */
  framed?: boolean;
  /** @default "h2" */
  headingTag?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  /** Controlled step, 0 to 3. */
  step?: number;
  /** Starting step when uncontrolled. @default 0 */
  defaultStep?: number;
  onStepChange?: (step: number) => void;
  /** Starting answers. */
  defaultValues?: Partial<MultiStepFormValues>;
  /** Called with every answer when the last step is submitted. */
  onComplete?: (values: MultiStepFormValues) => void;
  /** Last-step button. @default "Create Workspace" */
  submitLabel?: string;
  /** @default "Continue" */
  nextLabel?: string;
  /** @default "Back" */
  backLabel?: string;
  /** @default "desktop-plus" */
  desktopSize?: "desktop-plus" | "desktop" | "tablet" | "phone";
}
export function MultiStepForm(props: MultiStepFormProps): JSX.Element;
