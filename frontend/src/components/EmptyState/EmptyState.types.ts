import type {
    HTMLAttributes,
    ReactNode,
} from "react";

export type EmptyStateVariant =
    | "default"
    | "search"
    | "error"
    | "no-data"
    | "offline"
    | "access-denied";

export interface EmptyStateAction {
    label: string;

    onClick: () => void;

    disabled?: boolean;

    loading?: boolean;
}

export interface EmptyStateProps
    extends Omit<
        HTMLAttributes<HTMLDivElement>,
        "title"
    > {
    title: ReactNode;

    description?: ReactNode;

    icon?: ReactNode;

    variant?: EmptyStateVariant;

    action?: EmptyStateAction;

    secondaryAction?: EmptyStateAction;

    fullHeight?: boolean;

    centered?: boolean;

    className?: string;
}