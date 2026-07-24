import type {
    ButtonColor,
    ButtonSize,
    ButtonVariant,
} from "./Button.types";

export const buttonVariantStyles: Record<
    ButtonVariant,
    string
> = {
    contained: "btn-contained",
    outlined: "btn-outlined",
    text: "btn-text",
};

export const buttonColorStyles: Record<
    ButtonColor,
    string
> = {
    primary: "btn-primary",
    secondary: "btn-secondary",
    success: "btn-success",
    warning: "btn-warning",
    error: "btn-error",
};

export const buttonSizeStyles: Record<
    ButtonSize,
    string
> = {
    small: "btn-small",
    medium: "btn-medium",
    large: "btn-large",
};

export const buttonStateStyles = {
    loading: "btn-loading",
    disabled: "btn-disabled",
    fullWidth: "btn-full-width",
    rounded: "btn-rounded",
    elevation: "btn-elevation",
} as const;

export const buttonBaseClass =
    "btn";