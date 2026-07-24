import { forwardRef } from "react";

import type { ButtonProps } from "./Button.types";

import {
    buttonBaseClass,
    buttonColorStyles,
    buttonSizeStyles,
    buttonStateStyles,
    buttonVariantStyles,
} from "./Button.styles";

const Button = forwardRef<
    HTMLButtonElement,
    ButtonProps
>(
    (
        {
            children,
            variant = "contained",
            color = "primary",
            size = "medium",
            fullWidth = false,
            loading = false,
            rounded = false,
            elevation = false,
            disabled = false,
            startIcon,
            endIcon,
            className = "",
            type = "button",
            ...props
        },
        ref,
    ) => {
        const classes = [
            buttonBaseClass,
            buttonVariantStyles[
                variant
            ],
            buttonColorStyles[color],
            buttonSizeStyles[size],
            fullWidth
                ? buttonStateStyles.fullWidth
                : "",
            rounded
                ? buttonStateStyles.rounded
                : "",
            elevation
                ? buttonStateStyles.elevation
                : "",
            loading
                ? buttonStateStyles.loading
                : "",
            disabled
                ? buttonStateStyles.disabled
                : "",
            className,
        ]
            .filter(Boolean)
            .join(" ");

        return (
            <button
                ref={ref}
                type={type}
                className={classes}
                disabled={
                    disabled || loading
                }
                {...props}
            >
                {startIcon}

                {loading
                    ? "Loading..."
                    : children}

                {endIcon}
            </button>
        );
    },
);

Button.displayName = "Button";

export default Button;