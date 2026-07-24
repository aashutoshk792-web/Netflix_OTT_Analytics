import {
    useCallback,
    useMemo,
    useState,
} from "react";

export interface UsePaginationOptions {
    initialPage?: number;
    pageSize?: number;
    totalItems?: number;
}

export interface UsePaginationReturn {
    readonly page: number;
    readonly pageSize: number;
    readonly totalPages: number;

    readonly canNext: boolean;
    readonly canPrevious: boolean;

    readonly nextPage: () => void;
    readonly previousPage: () => void;
    readonly goToPage: (
        page: number,
    ) => void;

    readonly reset: () => void;

    readonly startIndex: number;
    readonly endIndex: number;
}

const usePagination = (
    options?: UsePaginationOptions,
): UsePaginationReturn => {
    const initialPage =
        options?.initialPage ?? 1;

    const pageSize =
        options?.pageSize ?? 10;

    const totalItems =
        options?.totalItems ?? 0;

    const totalPages = Math.max(
        1,
        Math.ceil(totalItems / pageSize),
    );

    const [page, setPage] =
        useState(initialPage);

    const nextPage = useCallback(() => {
        setPage((previous) =>
            Math.min(previous + 1, totalPages),
        );
    }, [totalPages]);

    const previousPage = useCallback(() => {
        setPage((previous) =>
            Math.max(previous - 1, 1),
        );
    }, []);

    const goToPage = useCallback(
        (nextPage: number) => {
            setPage(
                Math.min(
                    totalPages,
                    Math.max(1, nextPage),
                ),
            );
        },
        [totalPages],
    );

    const reset = useCallback(() => {
        setPage(initialPage);
    }, [initialPage]);

    const startIndex = useMemo(
        () => (page - 1) * pageSize,
        [page, pageSize],
    );

    const endIndex = useMemo(
        () =>
            Math.min(
                startIndex + pageSize,
                totalItems,
            ),
        [
            startIndex,
            pageSize,
            totalItems,
        ],
    );

    return useMemo(
        () => ({
            page,

            pageSize,

            totalPages,

            canNext:
                page < totalPages,

            canPrevious:
                page > 1,

            nextPage,

            previousPage,

            goToPage,

            reset,

            startIndex,

            endIndex,
        }),
        [
            page,
            pageSize,
            totalPages,
            nextPage,
            previousPage,
            goToPage,
            reset,
            startIndex,
            endIndex,
        ],
    );
};

export default usePagination;