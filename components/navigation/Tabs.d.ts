export type TabOption = string | { label: React.ReactNode; value?: string | number; disabled?: boolean; error?: boolean; id?: string; controls?: string };
/** Joined row of tabs (tablist). The first and last tabs round their outer corners. */
export interface TabsProps extends Omit<React.HTMLAttributes<HTMLDivElement>,"onChange"|"defaultValue"> {
  /** Tab labels, or objects with label / value / disabled / error / id / controls (id of the panel). @default ["Overview","Reports","Settings"] */
  tabs?: TabOption[];
  /** Controlled active tab value. */
  value?: string | number;
  /** Starting tab when uncontrolled. Defaults to the first enabled tab. */
  defaultValue?: string | number;
  /** Called with the newly active value. */
  onChange?: (value: string | number) => void;
  /** Transparent tabs with 30% white borders for dark surfaces. @default false */
  onDark?: boolean;
  /** @default "Tabs" */
  "aria-label"?: string;
}
export function Tabs(props: TabsProps): JSX.Element;
