/** Modal form for inviting a teammate: name, work email, phone, welcome-email opt-in. */
export interface InviteTeammateFormProps extends React.FormHTMLAttributes<HTMLFormElement> {
  /** @default false */
  framed?: boolean;
  /** @default "Invite a teammate" */
  headline?: React.ReactNode;
  /** @default "They get an email with a link to join this workspace." */
  subhead?: React.ReactNode;
  /** @default "h2" */
  headingTag?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  /** @default "Invite" */
  submitLabel?: string;
  /** Shows the close button in the header. */
  onClose?: () => void;
  /** @default "Close" */
  closeLabel?: string;
  /** @default "desktop-plus" */
  desktopSize?: "desktop-plus" | "desktop" | "tablet" | "phone";
}
export function InviteTeammateForm(props: InviteTeammateFormProps): JSX.Element;
