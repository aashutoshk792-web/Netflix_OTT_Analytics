import type {
    HTMLAttributes,
    ReactNode,
} from "react";

export interface DataGridColumn<T = unknown> {
    key: keyof T | string;

    header: ReactNode;

    width?: number | string;

    minWidth?: number;

    maxWidth?: number;

    align?: "left" | "center" | "right";

    sortable?: boolean;

    resizable?: boolean;

    fixed?: "left" | "right";

    render?: (
        value: unknown,
        row: T,
        index: number,
    ) => ReactNode;
}

export interface DataGridProps<T = unknown>
    extends HTMLAttributes<HTMLDivElement> {
    columns: DataGridColumn<T>[];

    rows: T[];

    rowKey?: keyof T | ((row: T) => string);

    loading?: boolean;

    selectable?: boolean;

    hoverable?: boolean;

    bordered?: boolean;

    striped?: boolean;

    stickyHeader?: boolean;

    virtualized?: boolean;

    emptyText?: ReactNode;

    onRowClick?: (
        row: T,
        index: number,
    ) => void;

    className?: string;
}