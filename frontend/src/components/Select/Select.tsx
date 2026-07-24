import { forwardRef } from "react";

import type { SelectProps } from "./Select.types";

import {
    selectAdornmentStyles,
    selectBaseClass,
    selectSizeStyles,
    selectStateStyles,
    selectVariantStyles,
} from "./Select.styles";

const Select = forwardRef<
    HTMLSelectElement,
    SelectProps
>(
    (
        {
            options,
            variant = "outlined",
            size = "medium",
            fullWidth = false,
            loading = false,
            disabled = false,
            error = false,
            startAdornment,
            endAdornment,
            selectClassName = "",
            ...props
        },
        ref,
    ) => {
        const className = [
            selectBaseClass,
            selectVariantStyles[variant],
            selectSizeStyles[size],
            fullWidth
                ? selectStateStyles.fullWidth
                : "",
            loading
                ? selectStateStyles.loading
                : "",
            disabled
                ? selectStateStyles.disabled
                : "",
            error
                ? selectStateStyles.error
                : "",
            startAdornment
                ? selectAdornmentStyles.start
                : "",
            endAdornment
                ? selectAdornmentStyles.end
                : "",
            selectClassName,
        ]
            .filter(Boolean)
            .join(" ");

        return (
            <select
                ref={ref}
                className={className}
                disabled={disabled || loading}
                {...props}
            >
                {options.map((option) => (
                    <option
                        key={String(option.value)}
                        value={option.value}
                        disabled={option.disabled}
                    >
                        {option.label}
                    </option>
                ))}
            </select>
        );
    },
);

Select.displayName = "Select";

export default Select;