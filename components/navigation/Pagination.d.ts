/** Prev arrow, page numbers with "…" gaps, next arrow. */
export interface PaginationProps extends Omit<React.HTMLAttributes<HTMLElement>,"onChange"> {
  /** Current page, 1-based. @default 1 */
  page?: number;
  /** Total pages. @default 1 */
  pageCount?: number;
  /** Called with the requested page. */
  onChange?: (page: number) => void;
  /** Pages shown either side of the current one before collapsing to "…". @default 1 */
  siblingCount?: number;
  /** Render pages as links instead of buttons. */
  getHref?: (page: number) => string;
  /** White numbers and dark arrows for dark surfaces. @default false */
  onDark?: boolean;
  /** @default "Pagination" */
  "aria-label"?: string;
}
export function Pagination(props: PaginationProps): JSX.Element;
