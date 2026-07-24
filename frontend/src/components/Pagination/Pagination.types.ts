import type {
    HTMLAttributes,
} from "react";

export type PaginationSize =
    | "small"
    | "medium"
    | "large";

export type PaginationVariant =
    | "outlined"
    | "contained"
    | "text";

export interface PaginationProps
    extends HTMLAttributes<HTMLDivElement> {
    page: number;

    pageSize: number;

    total: number;

    onPageChange: (
        page: number,
    ) => void;

    size?: PaginationSize;

    variant?: PaginationVariant;

    disabled?: boolean;

    loading?: boolean;

    siblingCount?: number;

    boundaryCount?: number;

    showFirstButton?: boolean;

    showLastButton?: boolean;

    showPrevButton?: boolean;

    showNextButton?: boolean;

    className?: string;
}