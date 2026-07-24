export type TableAlign =
    | "left"
    | "center"
    | "right";

export type SortDirection =
    | "asc"
    | "desc";

export interface TableColumn<
    T = Record<string, unknown>,
> {
    id: keyof T | string;

    label: string;

    align?: TableAlign;

    sortable?: boolean;

    hidden?: boolean;

    width?: number | string;

    minWidth?: number;

    maxWidth?: number;

    render?: (
        value: unknown,
        row: T,
    ) => React.ReactNode;
}

export interface TableSort {
    field: string;

    direction: SortDirection;
}

export interface TablePagination {
    page: number;

    pageSize: number;

    totalRows: number;
}

export interface TableSelection {
    enabled: boolean;

    selectedRows: string[];
}

export interface TableState {
    loading: boolean;

    selectedRows: string[];

    sort?: TableSort;

    pagination?: TablePagination;

    selection?: TableSelection;
}

export interface TableProps<
    T = Record<string, unknown>,
> {
    rows: T[];

    columns: TableColumn<T>[];

    state?: TableState;
}