import type {
    InputHTMLAttributes,
    ReactNode,
} from "react";

export type InputVariant =
    | "outlined"
    | "filled"
    | "standard";

export type InputSize =
    | "small"
    | "medium"
    | "large";

export interface InputProps
    extends Omit<
        InputHTMLAttributes<HTMLInputElement>,
        "size"
    > {
    label?: string;

    helperText?: string;

    error?: boolean;

    errorMessage?: string;

    fullWidth?: boolean;

    required?: boolean;

    loading?: boolean;

    disabled?: boolean;

    readOnly?: boolean;

    variant?: InputVariant;

    size?: InputSize;

    startAdornment?: ReactNode;

    endAdornment?: ReactNode;

    containerClassName?: string;

    inputClassName?: string;
}