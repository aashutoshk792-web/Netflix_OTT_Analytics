import type {
    BadgeProps,
    BadgeVariant,
    BadgeColor,
    BadgeSize,
} from "./Badge.types";

export const badgeBaseClass =
    "badge";

export const badgeVariantStyles: Record<
    BadgeVariant,
    string
> = {
    solid: "badge-solid",
    outlined: "badge-outlined",
    soft: "badge-soft",
};

export const badgeColorStyles: Record<
    BadgeColor,
    string
> = {
    primary: "badge-primary",
    secondary: "badge-secondary",
    success: "badge-success",
    warning: "badge-warning",
    error: "badge-error",
    info: "badge-info",
};

export const badgeSizeStyles: Record<
    BadgeSize,
    string
> = {
    small: "badge-small",
    medium: "badge-medium",
    large: "badge-large",
};

export const badgeStateStyles = {
    invisible: "badge-invisible",
    rounded: "badge-rounded",
} as const;

export const badgeSectionStyles = {
    container: "badge-container",
    content: "badge-content",
    indicator: "badge-indicator",
} as const;

export type BadgeClassProps = Pick<
    BadgeProps,
    | "variant"
    | "color"
    | "size"
    | "invisible"
    | "rounded"
>;