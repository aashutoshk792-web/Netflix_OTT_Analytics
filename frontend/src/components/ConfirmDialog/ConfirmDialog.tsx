import { forwardRef } from "react";

import type { ConfirmDialogProps } from "./ConfirmDialog.types";

import {
    confirmDialogBaseClass,
    confirmDialogSectionStyles,
    confirmDialogStateStyles,
    confirmDialogVariantStyles,
} from "./ConfirmDialog.styles";

const ConfirmDialog = forwardRef<
    HTMLDivElement,
    ConfirmDialogProps
>(
    (
        {
            title,
            description,
            open,
            variant = "default",
            confirmAction,
            cancelAction,
            icon,
            disableBackdropClick = false,
            className = "",
            ...props
        },
        ref,
    ) => {
        if (!open) {
            return null;
        }

        const classes = [
            confirmDialogBaseClass,
            confirmDialogVariantStyles[variant],
            confirmDialogStateStyles.open,
            disableBackdropClick
                ? confirmDialogStateStyles.disableBackdropClick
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
                <div className={confirmDialogSectionStyles.overlay}>
                    <div className={confirmDialogSectionStyles.container}>
                        <div className={confirmDialogSectionStyles.header}>
                            {icon && (
                                <div
                                    className={
                                        confirmDialogSectionStyles.icon
                                    }
                                >
                                    {icon}
                                </div>
                            )}

                            <h2
                                className={
                                    confirmDialogSectionStyles.title
                                }
                            >
                                {title}
                            </h2>

                            {description && (
                                <p
                                    className={
                                        confirmDialogSectionStyles.description
                                    }
                                >
                                    {description}
                                </p>
                            )}
                        </div>

                        <div
                            className={
                                confirmDialogSectionStyles.actions
                            }
                        >
                            <button
                                type="button"
                                className={
                                    confirmDialogSectionStyles.cancelButton
                                }
                                onClick={cancelAction.onClick}
                                disabled={
                                    cancelAction.disabled ||
                                    cancelAction.loading
                                }
                            >
                                {cancelAction.loading
                                    ? "Loading..."
                                    : cancelAction.label}
                            </button>

                            <button
                                type="button"
                                className={
                                    confirmDialogSectionStyles.confirmButton
                                }
                                onClick={confirmAction.onClick}
                                disabled={
                                    confirmAction.disabled ||
                                    confirmAction.loading
                                }
                            >
                                {confirmAction.loading
                                    ? "Loading..."
                                    : confirmAction.label}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    },
);

ConfirmDialog.displayName = "ConfirmDialog";

export default ConfirmDialog;