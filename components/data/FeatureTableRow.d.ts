/** One row of a plan comparison table: plan header, feature row, or collapsible group header. */
export interface FeatureTableRowProps extends React.HTMLAttributes<HTMLDivElement> {
  /** row = feature + plan cells; plan-header = table title + plan names; accordion-header = chevron + group title. @default "row" */
  variant?: "row" | "plan-header" | "accordion-header";
  /** Neutral surface: white or muted grey. Alternate for zebra striping. @default "light" */
  color?: "light" | "muted";
  /** Feature name, table title, or group title. */
  label?: React.ReactNode;
  /** Plan names for plan-header (up to four). @default ["Plan 01","Plan 02","Plan 03","Plan 04"] */
  plans?: React.ReactNode[];
  /** Plan cells for row (up to four). true = mint check, false/null = empty, anything else renders as text. @default [true,true,true,true] */
  cells?: Array<boolean | React.ReactNode>;
  /** Accordion-header only: expanded state (chevron down when open, right when closed). @default true */
  open?: boolean;
  /** Accordion-header only: toggle handler. */
  onToggle?: () => void;
  /** Accordion-header only: HTML heading tag (visual size stays H5). @default "h3" */
  headingTag?: "h2" | "h3" | "h4" | "h5" | "h6";
  /** Accordion-header only: id of the rows region this header controls. */
  controls?: string;
  /** Responsive tier. Tablet shares plan columns equally; phone stacks the label above the cells. @default "desktop-plus" */
  desktopSize?: "desktop-plus" | "desktop" | "tablet" | "phone";
}
export function FeatureTableRow(props: FeatureTableRowProps): JSX.Element;
