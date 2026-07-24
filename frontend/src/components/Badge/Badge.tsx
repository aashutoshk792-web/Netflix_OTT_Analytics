import { forwardRef } from "react";

import type { BadgeProps } from "./Badge.types";

import {
    badgeBaseClass,
    badgeColorStyles,
    badgeSectionStyles,
    badgeSizeStyles,
    badgeStateStyles,
    badgeVariantStyles,
} from "./Badge.styles";

const Badge = forwardRef<
    HTMLSpanElement,
    BadgeProps
>(
    (
        {
            children,
            variant = "solid",
            color = "primary",
            size = "medium",
            content,
            invisible = false,
            rounded = false,
            className = "",
            ...props
        },
        ref,
    ) => {
        const classes = [
            badgeBaseClass,
            badgeVariantStyles[variant],
            badgeColorStyles[color],
            badgeSizeStyles[size],
            invisible
                ? badgeStateStyles.invisible
                : "",
            rounded
                ? badgeStateStyles.rounded
                : "",
            className,
        ]
            .filter(Boolean)
            .join(" ");

        if (invisible) {
            return null;
        }

        return (
            <span
                ref={ref}
                className={classes}
                {...props}
            >
                <span className={badgeSectionStyles.container}>
                    {children}

                    {content && (
                        <span
                            className={
                                badgeSectionStyles.indicator
                            }
                        >
                            {content}
                        </span>
                    )}
                </span>
            </span>
        );
    },
);

Badge.displayName = "Badge";

export default Badge;