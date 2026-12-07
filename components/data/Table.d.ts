export type TableSortDirection = "ascending" | "descending";
export interface TableColumn {
  key: string;
  label: React.ReactNode;
  /** numeric right-aligns the header and cells. */
  type?: "text" | "numeric";
  /** Set false to stop this column sorting when onSortChange is passed. */
  sortable?: boolean;
  /** Custom cell content (e.g. a Tag for a slot cell). Defaults to row[key]. */
  render?: (row: any) => React.ReactNode;
}
/** Data table: muted 36px header row with sortable header cells, 40px body rows, optional checkbox selection. */
export interface TableProps extends React.TableHTMLAttributes<HTMLTableElement> {
  /** Column definitions. */
  columns?: TableColumn[];
  /** Row objects. A row with disabled: true greys out and cannot be selected. */
  rows?: Array<Record<string, any>>;
  /** Field used as the row key and selection id. @default "id" */
  rowKey?: string;
  /** Adds a leading checkbox column with select-all in the header. @default false */
  selectable?: boolean;
  /** Controlled selected row keys. */
  selected?: Array<string | number>;
  /** Called with the new selected keys. */
  onSelectionChange?: (keys: Array<string | number>) => void;
  /** Controlled sort state. */
  sort?: { key: string; direction: TableSortDirection } | null;
  /** Makes headers sortable. Cycles none, ascending, descending. */
  onSortChange?: (sort: { key: string; direction: TableSortDirection } | null) => void;
  /** Optional caption above the table. */
  caption?: React.ReactNode;
}
export function Table(props: TableProps): JSX.Element;

/** Header cell for custom tables. */
export interface TableHeaderCellProps extends React.ThHTMLAttributes<HTMLTableCellElement> {
  sort?: "none" | TableSortDirection;
  onSort?: () => void;
  align?: "start" | "end";
}
export function TableHeaderCell(props: TableHeaderCellProps): JSX.Element;

/** Body cell for custom tables. */
export interface TableCellProps extends React.TdHTMLAttributes<HTMLTableCellElement> {
  type?: "text" | "numeric";
}
export function TableCell(props: TableCellProps): JSX.Element;

/** Body row for custom tables. */
export interface TableRowProps extends React.HTMLAttributes<HTMLTableRowElement> {
  selected?: boolean;
  disabled?: boolean;
  selectable?: boolean;
  onSelectChange?: (selected: boolean) => void;
  selectLabel?: string;
}
export function TableRow(props: TableRowProps): JSX.Element;
