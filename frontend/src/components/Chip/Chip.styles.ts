import type {
    ChipProps,
    ChipVariant,
    ChipColor,
    ChipSize,
} from "./Chip.types";

export const chipBaseClass =
    "chip";

export const chipVariantStyles: Record<
    ChipVariant,
    string
> = {
    filled: "chip-filled",
    outlined: "chip-outlined",
};

export const chipColorStyles: Record<
    ChipColor,
    string
> = {
    default: "chip-default",
    primary: "chip-primary",
    secondary: "chip-secondary",
    success: "chip-success",
    warning: "chip-warning",
    error: "chip-error",
};

export const chipSizeStyles: Record<
    ChipSize,
    string
> = {
    small: "chip-small",
    medium: "chip-medium",
};

export const chipStateStyles = {
    clickable: "chip-clickable",
    disabled: "chip-disabled",
} as const;

export const chipSectionStyles = {
    container: "chip-container",
    avatar: "chip-avatar",
    icon: "chip-icon",
    label: "chip-label",
    deleteButton: "chip-delete-button",
} as const;

export type ChipClassProps = Pick<
    ChipProps,
    | "variant"
    | "color"
    | "size"
    | "clickable"
    | "disabled"
>;