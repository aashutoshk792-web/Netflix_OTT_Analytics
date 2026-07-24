import type {
    HTMLAttributes,
    ReactNode,
} from "react";

export type ErrorStateVariant =
    | "default"
    | "network"
    | "server"
    | "permission"
    | "not-found"
    | "timeout";

export interface ErrorStateAction {
    label: string;

    onClick: () => void;

    disabled?: boolean;

    loading?: boolean;
}

export interface ErrorStateProps
    extends Omit<
        HTMLAttributes<HTMLDivElement>,
        "title"
    > {
    title: ReactNode;

    description?: ReactNode;

    icon?: ReactNode;

    variant?: ErrorStateVariant;

    action?: ErrorStateAction;

    secondaryAction?: ErrorStateAction;

    fullHeight?: boolean;

    centered?: boolean;

    className?: string;
}