import { forwardRef } from "react";

import type { ToastProps } from "./Toast.types";

import {
    toastBaseClass,
    toastPositionStyles,
    toastSectionStyles,
    toastStateStyles,
    toastVariantStyles,
} from "./Toast.styles";

const Toast = forwardRef<
    HTMLDivElement,
    ToastProps
>(
    (
        {
            title,
            message,
            variant = "info",
            position = "top-right",
            open = true,
            action,
            closable = false,
            className = "",
            ...props
        },
        ref,
    ) => {
        if (!open) {
            return null;
        }

        const classes = [
            toastBaseClass,
            toastVariantStyles[variant],
            toastPositionStyles[position],
            open
                ? toastStateStyles.open
                : "",
            closable
                ? toastStateStyles.closable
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
                <div className={toastSectionStyles.container}>
                    <div className={toastSectionStyles.content}>
                        <div className={toastSectionStyles.title}>
                            {title}
                        </div>

                        {message && (
                            <div className={toastSectionStyles.message}>
                                {message}
                            </div>
                        )}
                    </div>

                    {(action || closable) && (
                        <div className={toastSectionStyles.actions}>
                            {action && (
                                <button
                                    type="button"
                                    onClick={action.onClick}
                                >
                                    {action.label}
                                </button>
                            )}

                            {closable && (
                                <button
                                    type="button"
                                    className={
                                        toastSectionStyles.closeButton
                                    }
                                >
                                    ×
                                </button>
                            )}
                        </div>
                    )}
                </div>
            </div>
        );
    },
);

Toast.displayName = "Toast";

export default Toast;