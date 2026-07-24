import { forwardRef } from "react";

import type { CardProps } from "./Card.types";

import {
    cardBaseClass,
    cardPaddingStyles,
    cardSectionStyles,
    cardStateStyles,
    cardVariantStyles,
} from "./Card.styles";

const Card = forwardRef<
    HTMLDivElement,
    CardProps
>(
    (
        {
            children,
            title,
            subtitle,
            header,
            footer,
            actions,
            variant = "elevated",
            padding = "medium",
            fullWidth = false,
            loading = false,
            hoverable = false,
            clickable = false,
            className = "",
            ...props
        },
        ref,
    ) => {
        const classes = [
            cardBaseClass,
            cardVariantStyles[variant],
            cardPaddingStyles[padding],
            fullWidth
                ? cardStateStyles.fullWidth
                : "",
            loading
                ? cardStateStyles.loading
                : "",
            hoverable
                ? cardStateStyles.hoverable
                : "",
            clickable
                ? cardStateStyles.clickable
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
                {(header ||
                    title ||
                    subtitle) && (
                    <div
                        className={
                            cardSectionStyles.header
                        }
                    >
                        {header}

                        {title && (
                            <h3>{title}</h3>
                        )}

                        {subtitle && (
                            <p>{subtitle}</p>
                        )}
                    </div>
                )}

                <div
                    className={
                        cardSectionStyles.body
                    }
                >
                    {loading
                        ? "Loading..."
                        : children}
                </div>

                {actions && (
                    <div
                        className={
                            cardSectionStyles.actions
                        }
                    >
                        {actions}
                    </div>
                )}

                {footer && (
                    <div
                        className={
                            cardSectionStyles.footer
                        }
                    >
                        {footer}
                    </div>
                )}
            </div>
        );
    },
);

Card.displayName = "Card";

export default Card;