import type {
    PageHeaderProps,
} from "./PageHeader.types";

export const pageHeaderBaseClass =
    "page-header";

export const pageHeaderStateStyles = {
    hasBreadcrumb: "page-header-has-breadcrumb",
    hasActions: "page-header-has-actions",
} as const;

export const pageHeaderSectionStyles = {
    container: "page-header-container",
    header: "page-header-header",
    content: "page-header-content",
    breadcrumb: "page-header-breadcrumb",
    icon: "page-header-icon",
    title: "page-header-title",
    subtitle: "page-header-subtitle",
    extra: "page-header-extra",
    actions: "page-header-actions",
    primaryAction: "page-header-primary-action",
    secondaryAction: "page-header-secondary-action",
} as const;

export type PageHeaderClassProps = Pick<
    PageHeaderProps,
    | "breadcrumb"
    | "primaryAction"
    | "secondaryAction"
>;