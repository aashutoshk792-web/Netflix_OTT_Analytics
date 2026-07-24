import type {
    ToastProps,
    ToastVariant,
    ToastPosition,
} from "./Toast.types";

export const toastBaseClass =
    "toast";

export const toastVariantStyles: Record<
    ToastVariant,
    string
> = {
    success: "toast-success",
    error: "toast-error",
    warning: "toast-warning",
    info: "toast-info",
};

export const toastPositionStyles: Record<
    ToastPosition,
    string
> = {
    "top-left": "toast-top-left",
    "top-right": "toast-top-right",
    "bottom-left": "toast-bottom-left",
    "bottom-right": "toast-bottom-right",
};

export const toastStateStyles = {
    open: "toast-open",
    closable: "toast-closable",
} as const;

export const toastSectionStyles = {
    container: "toast-container",
    icon: "toast-icon",
    content: "toast-content",
    title: "toast-title",
    message: "toast-message",
    actions: "toast-actions",
    closeButton: "toast-close-button",
} as const;

export type ToastClassProps = Pick<
    ToastProps,
    | "variant"
    | "position"
    | "open"
    | "closable"
>;