import type {
    HTMLAttributes,
    ReactNode,
} from "react";

export type AvatarSize =
    | "xs"
    | "sm"
    | "md"
    | "lg"
    | "xl";

export type AvatarShape =
    | "circle"
    | "rounded"
    | "square";

export interface AvatarProps
    extends HTMLAttributes<HTMLDivElement> {
    src?: string;

    alt?: string;

    name?: string;

    size?: AvatarSize;

    shape?: AvatarShape;

    icon?: ReactNode;

    loading?: boolean;

    fallback?: ReactNode;

    bordered?: boolean;

    className?: string;
}