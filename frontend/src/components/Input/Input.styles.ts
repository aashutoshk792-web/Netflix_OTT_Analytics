import type {
    InputSize,
    InputVariant,
} from "./Input.types";

export const inputBaseClass =
    "input";

export const inputVariantStyles: Record<
    InputVariant,
    string
> = {
    outlined: "input-outlined",
    filled: "input-filled",
    standard: "input-standard",
};

export const inputSizeStyles: Record<
    InputSize,
    string
> = {
    small: "input-small",
    medium: "input-medium",
    large: "input-large",
};

export const inputStateStyles = {
    fullWidth: "input-full-width",
    disabled: "input-disabled",
    error: "input-error",
    loading: "input-loading",
    readOnly: "input-readonly",
} as const;

export const inputAdornmentStyles = {
    start: "input-adornment-start",
    end: "input-adornment-end",
} as const;