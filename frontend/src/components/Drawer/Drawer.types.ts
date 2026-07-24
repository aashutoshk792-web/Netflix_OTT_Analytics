import type {
    HTMLAttributes,
    ReactNode,
} from "react";

export type DrawerAnchor =
    | "left"
    | "right"
    | "top"
    | "bottom";

export type DrawerSize =
    | "small"
    | "medium"
    | "large"
    | "full";

export interface DrawerProps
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

    anchor?: DrawerAnchor;

    size?: DrawerSize;

    loading?: boolean;

    fullWidth?: boolean;

    closeOnBackdropClick?: boolean;

    closeOnEscape?: boolean;

    showCloseButton?: boolean;

    keepMounted?: boolean;
}