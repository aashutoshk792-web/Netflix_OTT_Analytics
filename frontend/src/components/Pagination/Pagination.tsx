import { forwardRef } from "react";

import type { PaginationProps } from "./Pagination.types";

import {
    paginationBaseClass,
    paginationSectionStyles,
    paginationSizeStyles,
    paginationStateStyles,
    paginationVariantStyles,
} from "./Pagination.styles";

const Pagination = forwardRef<
    HTMLDivElement,
    PaginationProps
>(
    (
        {
            page,
            pageSize,
            total,
            onPageChange,
            size = "medium",
            variant = "outlined",
            disabled = false,
            loading = false,
            showFirstButton = true,
            showLastButton = true,
            showPrevButton = true,
            showNextButton = true,
            className = "",
            ...props
        },
        ref,
    ) => {
        const totalPages = Math.max(
            1,
            Math.ceil(total / pageSize),
        );

        const classes = [
            paginationBaseClass,
            paginationVariantStyles[variant],
            paginationSizeStyles[size],
            disabled
                ? paginationStateStyles.disabled
                : "",
            loading
                ? paginationStateStyles.loading
                : "",
            className,
        ]
            .filter(Boolean)
            .join(" ");

        return (
            <div
                ref={ref}
                className={classes}
                {...props}
            >
                <div
                    className={
                        paginationSectionStyles.container
                    }
                >
                    {showFirstButton && (
                        <button
                            type="button"
                            disabled={
                                disabled ||
                                page === 1
                            }
                            onClick={() =>
                                onPageChange(1)
                            }
                        >
                            First
                        </button>
                    )}

                    {showPrevButton && (
                        <button
                            type="button"
                            disabled={
                                disabled ||
                                page === 1
                            }
                            onClick={() =>
                                onPageChange(
                                    page - 1,
                                )
                            }
                        >
                            Prev
                        </button>
                    )}

                    <span
                        className={
                            paginationSectionStyles.active
                        }
                    >
                        {page} / {totalPages}
                    </span>

                    {showNextButton && (
                        <button
                            type="button"
                            disabled={
                                disabled ||
                                page >= totalPages
                            }
                            onClick={() =>
                                onPageChange(
                                    page + 1,
                                )
                            }
                        >
                            Next
                        </button>
                    )}

                    {showLastButton && (
                        <button
                            type="button"
                            disabled={
                                disabled ||
                                page >= totalPages
                            }
                            onClick={() =>
                                onPageChange(
                                    totalPages,
                                )
                            }
                        >
                            Last
                        </button>
                    )}
                </div>
            </div>
        );
    },
);

Pagination.displayName = "Pagination";

export default Pagination;