import type {
    HTMLAttributes,
    ReactNode,
} from "react";

export interface TableColumn<T = unknown> {
    key: keyof T | string;

    title: ReactNode;

    width?: number | string;

    align?: "left" | "center" | "right";

    sortable?: boolean;

    fixed?: "left" | "right";

    render?: (
        value: unknown,
        record: T,
        index: number,
    ) => ReactNode;
}

export interface TableProps<T = unknown>
    extends HTMLAttributes<HTMLTableElement> {
    columns: TableColumn<T>[];

    data: T[];

    rowKey?: keyof T | ((record: T) => string);

    loading?: boolean;

    bordered?: boolean;

    striped?: boolean;

    hoverable?: boolean;

    stickyHeader?: boolean;

    emptyText?: ReactNode;

    onRowClick?: (
        record: T,
        index: number,
    ) => void;

    className?: string;
}