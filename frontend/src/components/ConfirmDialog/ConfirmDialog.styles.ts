import type {
    ConfirmDialogProps,
    ConfirmDialogVariant,
} from "./ConfirmDialog.types";

export const confirmDialogBaseClass =
    "confirm-dialog";

export const confirmDialogVariantStyles: Record<
    ConfirmDialogVariant,
    string
> = {
    default: "confirm-dialog-default",
    danger: "confirm-dialog-danger",
    warning: "confirm-dialog-warning",
};

export const confirmDialogStateStyles = {
    open: "confirm-dialog-open",
    disableBackdropClick:
        "confirm-dialog-disable-backdrop-click",
} as const;

export const confirmDialogSectionStyles = {
    overlay: "confirm-dialog-overlay",
    container: "confirm-dialog-container",
    header: "confirm-dialog-header",
    icon: "confirm-dialog-icon",
    title: "confirm-dialog-title",
    description: "confirm-dialog-description",
    actions: "confirm-dialog-actions",
    confirmButton: "confirm-dialog-confirm-button",
    cancelButton: "confirm-dialog-cancel-button",
} as const;

export type ConfirmDialogClassProps = Pick<
    ConfirmDialogProps,
    | "variant"
    | "open"
    | "disableBackdropClick"
>;