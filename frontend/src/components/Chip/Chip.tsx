import { forwardRef } from "react";

import type { ChipProps } from "./Chip.types";

import {
    chipBaseClass,
    chipColorStyles,
    chipSectionStyles,
    chipSizeStyles,
    chipStateStyles,
    chipVariantStyles,
} from "./Chip.styles";

const Chip = forwardRef<
    HTMLDivElement,
    ChipProps
>(
    (
        {
            label,
            variant = "filled",
            color = "default",
            size = "medium",
            icon,
            avatar,
            onDelete,
            clickable = false,
            disabled = false,
            className = "",
            ...props
        },
        ref,
    ) => {
        const classes = [
            chipBaseClass,
            chipVariantStyles[variant],
            chipColorStyles[color],
            chipSizeStyles[size],
            clickable
                ? chipStateStyles.clickable
                : "",
            disabled
                ? chipStateStyles.disabled
                : "",
            className,
        ]
            .filter(Boolean)
            .join(" ");

        return (
            <div
                ref={ref}
                className={classes}
                {...props}
            >
                <div className={chipSectionStyles.container}>
                    {avatar && (
                        <span className={chipSectionStyles.avatar}>
                            {avatar}
                        </span>
                    )}

                    {icon && (
                        <span className={chipSectionStyles.icon}>
                            {icon}
                        </span>
                    )}

                    <span className={chipSectionStyles.label}>
                        {label}
                    </span>

                    {onDelete && (
                        <button
                            type="button"
                            className={chipSectionStyles.deleteButton}
                            onClick={onDelete}
                            disabled={disabled}
                        >
                            ×
                        </button>
                    )}
                </div>
            </div>
        );
    },
);

Chip.displayName = "Chip";

export default Chip;