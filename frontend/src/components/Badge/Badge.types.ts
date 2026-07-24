import type {
    HTMLAttributes,
    ReactNode,
} from "react";

export type BadgeVariant =
    | "solid"
    | "outlined"
    | "soft";

export type BadgeColor =
    | "primary"
    | "secondary"
    | "success"
    | "warning"
    | "error"
    | "info";

export type BadgeSize =
    | "small"
    | "medium"
    | "large";

export interface BadgeProps
    extends Omit<
        HTMLAttributes<HTMLSpanElement>,
        "content"
    > {
    children?: ReactNode;

    variant?: BadgeVariant;

    color?: BadgeColor;

    size?: BadgeSize;

    content?: ReactNode;

    invisible?: boolean;

    rounded?: boolean;

    className?: string;
}