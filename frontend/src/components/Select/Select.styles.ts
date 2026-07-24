import type {
    SelectSize,
    SelectVariant,
} from "./Select.types";

export const selectBaseClass = "select";

export const selectVariantStyles: Record<
    SelectVariant,
    string
> = {
    outlined: "select-outlined",
    filled: "select-filled",
    standard: "select-standard",
};

export const selectSizeStyles: Record<
    SelectSize,
    string
> = {
    small: "select-small",
    medium: "select-medium",
    large: "select-large",
};

export const selectStateStyles = {
    fullWidth: "select-full-width",
    disabled: "select-disabled",
    error: "select-error",
    loading: "select-loading",
} as const;

export const selectAdornmentStyles = {
    start: "select-adornment-start",
    end: "select-adornment-end",
} as const;