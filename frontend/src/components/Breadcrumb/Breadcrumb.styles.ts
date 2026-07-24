import type {
    BreadcrumbProps,
} from "./Breadcrumb.types";

export const breadcrumbBaseClass =
    "breadcrumb";

export const breadcrumbStateStyles = {
    showHomeIcon: "breadcrumb-show-home-icon",
} as const;

export const breadcrumbSectionStyles = {
    container: "breadcrumb-container",
    list: "breadcrumb-list",
    item: "breadcrumb-item",
    link: "breadcrumb-link",
    current: "breadcrumb-current",
    icon: "breadcrumb-icon",
    separator: "breadcrumb-separator",
} as const;

export type BreadcrumbClassProps = Pick<
    BreadcrumbProps,
    "showHomeIcon"
>;