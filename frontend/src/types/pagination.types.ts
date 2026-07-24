export interface PaginationRequest {
    page: number;

    pageSize: number;
}

export interface PaginationMeta {
    totalItems: number;

    totalPages: number;

    currentPage: number;

    pageSize: number;

    hasNextPage: boolean;

    hasPreviousPage: boolean;
}

export interface PaginationLinks {
    first?: string;

    previous?: string;

    next?: string;

    last?: string;
}

export interface PaginationState {
    page: number;

    pageSize: number;

    totalItems: number;

    totalPages: number;
}

export interface PaginationOptions {
    pageSizeOptions?: number[];

    showFirstButton?: boolean;

    showLastButton?: boolean;
}

export interface PaginationInfo {
    startItem: number;

    endItem: number;

    showingItems: number;
}

export interface PaginatedData<T> {
    items: T[];

    meta: PaginationMeta;

    links?: PaginationLinks;
}

export interface PaginationResult<T> {
    data: PaginatedData<T>;

    info: PaginationInfo;
}