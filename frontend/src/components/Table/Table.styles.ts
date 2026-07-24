import type {
    TableProps,
} from "./Table.types";

export const tableBaseClass = "table";

export const tableStateStyles = {
    bordered: "table-bordered",
    striped: "table-striped",
    hoverable: "table-hoverable",
    stickyHeader: "table-sticky-header",
    loading: "table-loading",
} as const;

export const tableSectionStyles = {
    wrapper: "table-wrapper",
    table: "table-element",
    header: "table-header",
    headerRow: "table-header-row",
    headerCell: "table-header-cell",
    body: "table-body",
    row: "table-row",
    cell: "table-cell",
    footer: "table-footer",
    empty: "table-empty",
} as const;

export type TableClassProps = Pick<
    TableProps,
    | "bordered"
    | "striped"
    | "hoverable"
    | "stickyHeader"
    | "loading"
>;