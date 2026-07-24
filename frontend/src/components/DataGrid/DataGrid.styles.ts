import type {
    DataGridProps,
} from "./DataGrid.types";

export const dataGridBaseClass = "data-grid";

export const dataGridStateStyles = {
    bordered: "data-grid-bordered",
    striped: "data-grid-striped",
    hoverable: "data-grid-hoverable",
    selectable: "data-grid-selectable",
    stickyHeader: "data-grid-sticky-header",
    loading: "data-grid-loading",
    virtualized: "data-grid-virtualized",
} as const;

export const dataGridSectionStyles = {
    wrapper: "data-grid-wrapper",
    table: "data-grid-table",
    header: "data-grid-header",
    headerRow: "data-grid-header-row",
    headerCell: "data-grid-header-cell",
    body: "data-grid-body",
    row: "data-grid-row",
    cell: "data-grid-cell",
    footer: "data-grid-footer",
    empty: "data-grid-empty",
} as const;

export type DataGridClassProps = Pick<
    DataGridProps,
    | "bordered"
    | "striped"
    | "hoverable"
    | "selectable"
    | "stickyHeader"
    | "virtualized"
    | "loading"
>;