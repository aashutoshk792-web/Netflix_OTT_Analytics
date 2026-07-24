import type {
    HTMLAttributes,
    ReactNode,
} from "react";

export type ModalSize =
    | "small"
    | "medium"
    | "large"
    | "fullscreen";

export interface ModalProps
    extends Omit<
        HTMLAttributes<HTMLDivElement>,
        "title"
    > {
    open: boolean;

    onClose: () => void;

    children: ReactNode;

    title?: ReactNode;

    description?: ReactNode;

    footer?: ReactNode;

    size?: ModalSize;

    loading?: boolean;

    closeOnBackdropClick?: boolean;

    closeOnEscape?: boolean;

    showCloseButton?: boolean;

    disableScrollLock?: boolean;

    fullWidth?: boolean;

    keepMounted?: boolean;
}