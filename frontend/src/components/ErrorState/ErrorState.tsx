import { forwardRef } from "react";

import type { ErrorStateProps } from "./ErrorState.types";

import {
    errorStateBaseClass,
    errorStateSectionStyles,
    errorStateStateStyles,
    errorStateVariantStyles,
} from "./ErrorState.styles";

const ErrorState = forwardRef<
    HTMLDivElement,
    ErrorStateProps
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
            errorStateBaseClass,
            errorStateVariantStyles[variant],
            fullHeight
                ? errorStateStateStyles.fullHeight
                : "",
            centered
                ? errorStateStateStyles.centered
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
                <div className={errorStateSectionStyles.container}>
                    {icon && (
                        <div className={errorStateSectionStyles.icon}>
                            {icon}
                        </div>
                    )}

                    <h2 className={errorStateSectionStyles.title}>
                        {title}
                    </h2>

                    {description && (
                        <p className={errorStateSectionStyles.description}>
                            {description}
                        </p>
                    )}

                    {(action || secondaryAction) && (
                        <div className={errorStateSectionStyles.actions}>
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

ErrorState.displayName = "ErrorState";

export default ErrorState;