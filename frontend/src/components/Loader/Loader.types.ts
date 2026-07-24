import type {
    HTMLAttributes,
} from "react";

export type LoaderSize =
    | "small"
    | "medium"
    | "large";

export type LoaderVariant =
    | "spinner"
    | "dots"
    | "pulse"
    | "bars"
    | "ring";

export interface LoaderProps
    extends HTMLAttributes<HTMLDivElement> {
    size?: LoaderSize;

    variant?: LoaderVariant;

    loading?: boolean;

    fullScreen?: boolean;

    overlay?: boolean;

    centered?: boolean;

    label?: string;

    color?: string;

    className?: string;
}