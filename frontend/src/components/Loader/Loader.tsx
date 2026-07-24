import { forwardRef } from "react";

import type { LoaderProps } from "./Loader.types";

import {
    loaderBaseClass,
    loaderSectionStyles,
    loaderSizeStyles,
    loaderStateStyles,
    loaderVariantStyles,
} from "./Loader.styles";

const Loader = forwardRef<
    HTMLDivElement,
    LoaderProps
>(
    (
        {
            loading = true,
            variant = "spinner",
            size = "medium",
            fullScreen = false,
            overlay = false,
            centered = false,
            label,
            className = "",
            ...props
        },
        ref,
    ) => {
        if (!loading) {
            return null;
        }

        const classes = [
            loaderBaseClass,
            loaderVariantStyles[variant],
            loaderSizeStyles[size],
            fullScreen
                ? loaderStateStyles.fullScreen
                : "",
            overlay
                ? loaderStateStyles.overlay
                : "",
            centered
                ? loaderStateStyles.centered
                : "",
            loaderStateStyles.loading,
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
                <div
                    className={
                        loaderSectionStyles.container
                    }
                >
                    <div
                        className={
                            loaderSectionStyles.indicator
                        }
                    />

                    {label && (
                        <span
                            className={
                                loaderSectionStyles.label
                            }
                        >
                            {label}
                        </span>
                    )}
                </div>
            </div>
        );
    },
);

Loader.displayName = "Loader";

export default Loader;