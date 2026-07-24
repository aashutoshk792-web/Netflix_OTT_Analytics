import type {
    ReactNode,
    SelectHTMLAttributes,
} from "react";

export interface SelectOption {
    label: string;

    value: string | number;

    disabled?: boolean;

    group?: string;
}

export type SelectVariant =
    | "outlined"
    | "filled"
    | "standard";

export type SelectSize =
    | "small"
    | "medium"
    | "large";

export interface SelectProps
    extends Omit<
        SelectHTMLAttributes<HTMLSelectElement>,
        "size"
    > {
    label?: string;

    helperText?: string;

    error?: boolean;

    errorMessage?: string;

    fullWidth?: boolean;

    loading?: boolean;

    disabled?: boolean;

    required?: boolean;

    variant?: SelectVariant;

    size?: SelectSize;

    options: SelectOption[];

    placeholder?: string;

    startAdornment?: ReactNode;

    endAdornment?: ReactNode;

    containerClassName?: string;

    selectClassName?: string;
}