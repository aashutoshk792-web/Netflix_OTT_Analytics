import type {
    HTMLAttributes,
    ReactNode,
} from "react";

export type ChipVariant =
    | "filled"
    | "outlined";

export type ChipColor =
    | "default"
    | "primary"
    | "secondary"
    | "success"
    | "warning"
    | "error";

export type ChipSize =
    | "small"
    | "medium";

export interface ChipProps
    extends Omit<
        HTMLAttributes<HTMLDivElement>,
        "color"
    > {
    label: ReactNode;

    variant?: ChipVariant;

    color?: ChipColor;

    size?: ChipSize;

    icon?: ReactNode;

    avatar?: ReactNode;

    onDelete?: () => void;

    clickable?: boolean;

    disabled?: boolean;

    className?: string;
}