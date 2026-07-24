import type {
    HTMLAttributes,
    ReactNode,
} from "react";

export type SkeletonVariant =
    | "text"
    | "rectangular"
    | "rounded"
    | "circular";

export type SkeletonAnimation =
    | "pulse"
    | "wave"
    | false;

export interface SkeletonProps
    extends HTMLAttributes<HTMLDivElement> {
    variant?: SkeletonVariant;

    animation?: SkeletonAnimation;

    width?: number | string;

    height?: number | string;

    lines?: number;

    loading?: boolean;

    borderRadius?: number | string;

    className?: string;

    children?: ReactNode;
}