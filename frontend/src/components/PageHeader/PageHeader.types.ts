import type {
    HTMLAttributes,
    ReactNode,
} from "react";

export interface PageHeaderAction {
    label: string;

    onClick: () => void;

    disabled?: boolean;

    loading?: boolean;
}

export interface PageHeaderProps
    extends Omit<
        HTMLAttributes<HTMLDivElement>,
        "title"
    > {
    title: ReactNode;

    subtitle?: ReactNode;

    breadcrumb?: ReactNode;

    primaryAction?: PageHeaderAction;

    secondaryAction?: PageHeaderAction;

    icon?: ReactNode;

    extra?: ReactNode;

    className?: string;
}