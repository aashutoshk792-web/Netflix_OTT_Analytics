import type {
    DialogSize,
    DialogVariant,
} from "./Dialog.types";

export const dialogBaseClass = "dialog";

export const dialogSizeStyles: Record<
    DialogSize,
    string
> = {
    small: "dialog-small",
    medium: "dialog-medium",
    large: "dialog-large",
    fullscreen: "dialog-fullscreen",
};

export const dialogVariantStyles: Record<
    DialogVariant,
    string
> = {
    default: "dialog-default",
    success: "dialog-success",
    warning: "dialog-warning",
    error: "dialog-error",
    info: "dialog-info",
};

export const dialogStateStyles = {
    open: "dialog-open",
    loading: "dialog-loading",
    fullWidth: "dialog-full-width",
} as const;

export const dialogSectionStyles = {
    backdrop: "dialog-backdrop",
    container: "dialog-container",
    header: "dialog-header",
    body: "dialog-body",
    footer: "dialog-footer",
    actions: "dialog-actions",
    closeButton: "dialog-close-button",
} as const;