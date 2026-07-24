import type {
    HTMLAttributes,
    ReactNode,
} from "react";

export interface BreadcrumbItem {
    id: string;

    label: ReactNode;

    href?: string;

    disabled?: boolean;

    icon?: ReactNode;
}

export interface BreadcrumbProps
    extends HTMLAttributes<HTMLDivElement> {
    items: BreadcrumbItem[];

    separator?: ReactNode;

    maxItems?: number;

    showHomeIcon?: boolean;

    className?: string;
}