import { forwardRef } from "react";

import type { DialogProps } from "./Dialog.types";

import {
    dialogBaseClass,
    dialogSectionStyles,
    dialogSizeStyles,
    dialogStateStyles,
    dialogVariantStyles,
} from "./Dialog.styles";

const Dialog = forwardRef<
    HTMLDivElement,
    DialogProps
>(
    (
        {
            open,
            children,
            title,
            description,
            confirmText = "Confirm",
            cancelText = "Cancel",
            onConfirm,
            onCancel,
            size = "medium",
            variant = "default",
            loading = false,
            fullWidth = false,
            className = "",
            ...props
        },
        ref,
    ) => {
        if (!open) {
            return null;
        }

        const classes = [
            dialogBaseClass,
            dialogSizeStyles[size],
            dialogVariantStyles[variant],
            dialogStateStyles.open,
            loading ? dialogStateStyles.loading : "",
            fullWidth ? dialogStateStyles.fullWidth : "",
            className,
        ]
            .filter(Boolean)
            .join(" ");

        return (
            <div className={dialogSectionStyles.backdrop}>
                <div
                    ref={ref}
                    className={classes}
                    {...props}
                >
                    {(title || description) && (
                        <div className={dialogSectionStyles.header}>
                            {title && <h2>{title}</h2>}
                            {description && <p>{description}</p>}
                        </div>
                    )}

                    <div className={dialogSectionStyles.body}>
                        {loading ? "Loading..." : children}
                    </div>

                    <div className={dialogSectionStyles.footer}>
                        <div className={dialogSectionStyles.actions}>
                            <button
                                type="button"
                                onClick={onCancel}
                            >
                                {cancelText}
                            </button>

                            <button
                                type="button"
                                onClick={onConfirm}
                                disabled={loading}
                            >
                                {confirmText}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    },
);

Dialog.displayName = "Dialog";

export default Dialog;