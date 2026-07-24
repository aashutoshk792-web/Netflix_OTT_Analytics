import { forwardRef } from "react";

import type { InputProps } from "./Input.types";

import {
    inputAdornmentStyles,
    inputBaseClass,
    inputSizeStyles,
    inputStateStyles,
    inputVariantStyles,
} from "./Input.styles";

const Input = forwardRef<
    HTMLInputElement,
    InputProps
>(
    (
        {
            type = "text",
            variant = "outlined",
            size = "medium",
            fullWidth = false,
            loading = false,
            disabled = false,
            readOnly = false,
            error = false,
            startAdornment,
            endAdornment,
            inputClassName = "",
            ...props
        },
        ref,
    ) => {
        const className = [
            inputBaseClass,
            inputVariantStyles[
                variant
            ],
            inputSizeStyles[size],
            fullWidth
                ? inputStateStyles.fullWidth
                : "",
            loading
                ? inputStateStyles.loading
                : "",
            disabled
                ? inputStateStyles.disabled
                : "",
            readOnly
                ? inputStateStyles.readOnly
                : "",
            error
                ? inputStateStyles.error
                : "",
            startAdornment
                ? inputAdornmentStyles.start
                : "",
            endAdornment
                ? inputAdornmentStyles.end
                : "",
            inputClassName,
        ]
            .filter(Boolean)
            .join(" ");

        return (
            <input
                ref={ref}
                type={type}
                className={className}
                disabled={
                    disabled || loading
                }
                readOnly={readOnly}
                {...props}
            />
        );
    },
);

Input.displayName = "Input";

export default Input;