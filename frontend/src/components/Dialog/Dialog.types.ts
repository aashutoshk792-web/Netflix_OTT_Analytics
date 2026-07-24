import type {
    HTMLAttributes,
    ReactNode,
} from "react";

export type DialogSize =
    | "small"
    | "medium"
    | "large"
    | "fullscreen";

export type DialogVariant =
    | "default"
    | "success"
    | "warning"
    | "error"
    | "info";

export interface DialogProps
    extends Omit<
        HTMLAttributes<HTMLDivElement>,
        "title"
    > {
    open: boolean;

    onClose: () => void;

    children: ReactNode;

    title?: ReactNode;

    description?: ReactNode;

    confirmText?: string;

    cancelText?: string;

    onConfirm?: () => void;

    onCancel?: () => void;

    size?: DialogSize;

    variant?: DialogVariant;

    loading?: boolean;

    fullWidth?: boolean;

    showCloseButton?: boolean;

    closeOnBackdropClick?: boolean;

    closeOnEscape?: boolean;

    keepMounted?: boolean;
}