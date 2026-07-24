import { forwardRef } from "react";

import type { EmptyStateProps } from "./EmptyState.types";

import {
    emptyStateBaseClass,
    emptyStateSectionStyles,
    emptyStateStateStyles,
    emptyStateVariantStyles,
} from "./EmptyState.styles";

const EmptyState = forwardRef<
    HTMLDivElement,
    EmptyStateProps
>(
    (
        {
            title,
            description,
            icon,
            variant = "default",
            action,
            secondaryAction,
            fullHeight = false,
            centered = true,
            className = "",
            ...props
        },
        ref,
    ) => {
        const classes = [
            emptyStateBaseClass,
            emptyStateVariantStyles[variant],
            fullHeight
                ? emptyStateStateStyles.fullHeight
                : "",
            centered
                ? emptyStateStateStyles.centered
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
                <div className={emptyStateSectionStyles.container}>
                    {icon && (
                        <div className={emptyStateSectionStyles.icon}>
                            {icon}
                        </div>
                    )}

                    <h2 className={emptyStateSectionStyles.title}>
                        {title}
                    </h2>

                    {description && (
                        <p className={emptyStateSectionStyles.description}>
                            {description}
                        </p>
                    )}

                    {(action || secondaryAction) && (
                        <div className={emptyStateSectionStyles.actions}>
                            {action && (
                                <button
                                    type="button"
                                    onClick={action.onClick}
                                    disabled={
                                        action.disabled ||
                                        action.loading
                                    }
                                >
                                    {action.loading
                                        ? "Loading..."
                                        : action.label}
                                </button>
                            )}

                            {secondaryAction && (
                                <button
                                    type="button"
                                    onClick={secondaryAction.onClick}
                                    disabled={
                                        secondaryAction.disabled ||
                                        secondaryAction.loading
                                    }
                                >
                                    {secondaryAction.loading
                                        ? "Loading..."
                                        : secondaryAction.label}
                                </button>
                            )}
                        </div>
                    )}
                </div>
            </div>
        );
    },
);

EmptyState.displayName = "EmptyState";

export default EmptyState;