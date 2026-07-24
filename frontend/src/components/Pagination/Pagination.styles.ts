import type {
    PaginationProps,
} from "./Pagination.types";

export const paginationBaseClass =
    "pagination";

export const paginationStateStyles = {
    disabled: "pagination-disabled",
    loading: "pagination-loading",
} as const;

export const paginationVariantStyles = {
    outlined: "pagination-outlined",
    contained: "pagination-contained",
    text: "pagination-text",
} as const;

export const paginationSizeStyles = {
    small: "pagination-small",
    medium: "pagination-medium",
    large: "pagination-large",
} as const;

export const paginationSectionStyles = {
    container: "pagination-container",
    list: "pagination-list",
    item: "pagination-item",
    button: "pagination-button",
    active: "pagination-active",
    ellipsis: "pagination-ellipsis",
} as const;

export type PaginationClassProps = Pick<
    PaginationProps,
    | "disabled"
    | "loading"
    | "variant"
    | "size"
>;