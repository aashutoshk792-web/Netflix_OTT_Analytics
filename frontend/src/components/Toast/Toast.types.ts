import type {
    HTMLAttributes,
    ReactNode,
} from "react";

export type ToastVariant =
    | "success"
    | "error"
    | "warning"
    | "info";

export type ToastPosition =
    | "top-left"
    | "top-right"
    | "bottom-left"
    | "bottom-right";

export interface ToastAction {
    label: string;

    onClick: () => void;
}

export interface ToastProps
    extends Omit<
        HTMLAttributes<HTMLDivElement>,
        "title"
    > {
    title: ReactNode;

    message?: ReactNode;

    variant?: ToastVariant;

    position?: ToastPosition;

    open?: boolean;

    duration?: number;

    action?: ToastAction;

    closable?: boolean;

    className?: string;
}