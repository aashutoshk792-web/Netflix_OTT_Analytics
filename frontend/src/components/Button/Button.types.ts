import type {
    ButtonHTMLAttributes,
    ReactNode,
} from "react";

export type ButtonVariant =
    | "contained"
    | "outlined"
    | "text";

export type ButtonColor =
    | "primary"
    | "secondary"
    | "success"
    | "warning"
    | "error";

export type ButtonSize =
    | "small"
    | "medium"
    | "large";

export interface ButtonProps
    extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;

    variant?: ButtonVariant;

    color?: ButtonColor;

    size?: ButtonSize;

    fullWidth?: boolean;

    loading?: boolean;

    disabled?: boolean;

    startIcon?: ReactNode;

    endIcon?: ReactNode;

    rounded?: boolean;

    elevation?: boolean;
}