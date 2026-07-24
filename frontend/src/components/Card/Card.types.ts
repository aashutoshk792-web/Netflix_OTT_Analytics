import type {
    HTMLAttributes,
    ReactNode,
} from "react";

export type CardVariant =
    | "elevated"
    | "outlined"
    | "filled";

export type CardPadding =
    | "none"
    | "small"
    | "medium"
    | "large";

export interface CardProps
    extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;

    title?: string;

    subtitle?: string;

    header?: ReactNode;

    footer?: ReactNode;

    actions?: ReactNode;

    variant?: CardVariant;

    padding?: CardPadding;

    fullWidth?: boolean;

    loading?: boolean;

    hoverable?: boolean;

    clickable?: boolean;
}