export interface ApiResponse<T> {
    success: boolean;

    data: T;

    message: string;

    timestamp: string;
}

export interface ApiError {
    statusCode: number;

    message: string;

    error?: string;

    details?: unknown;

    path?: string;
}

export interface ApiPaginationMeta {
    totalItems: number;

    totalPages: number;

    currentPage: number;

    pageSize: number;

    hasNextPage: boolean;

    hasPreviousPage: boolean;
}

export interface PaginatedResponse<T> {
    items: T[];

    meta: ApiPaginationMeta;
}

export interface ApiRequestConfig {
    signal?: AbortSignal;

    headers?: Record<string, string>;

    params?: Record<
        string,
        string | number | boolean | undefined
    >;
}

export type ApiListResponse<T> =
    ApiResponse<PaginatedResponse<T>>;

export type ApiSingleResponse<T> =
    ApiResponse<T>;