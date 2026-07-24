import type {
    InputHTMLAttributes,
    ReactNode,
} from "react";

export type SearchBarSize =
    | "small"
    | "medium"
    | "large";

export interface SearchBarProps
    extends Omit<
        InputHTMLAttributes<HTMLInputElement>,
        "size" | "value" | "onChange"
    > {
    value: string;

    onChange: (
        value: string,
    ) => void;

    onSearch?: (
        value: string,
    ) => void;

    placeholder?: string;

    size?: SearchBarSize;

    loading?: boolean;

    disabled?: boolean;

    autoFocus?: boolean;

    clearable?: boolean;

    startIcon?: ReactNode;

    endIcon?: ReactNode;

    className?: string;
}