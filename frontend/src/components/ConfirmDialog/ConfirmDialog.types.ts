import type {
    HTMLAttributes,
    ReactNode,
} from "react";

export type ConfirmDialogVariant =
    | "default"
    | "danger"
    | "warning";

export interface ConfirmDialogAction {
    label: string;

    onClick: () => void;

    disabled?: boolean;

    loading?: boolean;
}

export interface ConfirmDialogProps
    extends Omit<
        HTMLAttributes<HTMLDivElement>,
        "title"
    > {
    title: ReactNode;

    description?: ReactNode;

    open: boolean;

    variant?: ConfirmDialogVariant;

    confirmAction: ConfirmDialogAction;

    cancelAction: ConfirmDialogAction;

    icon?: ReactNode;

    disableBackdropClick?: boolean;

    className?: string;
}