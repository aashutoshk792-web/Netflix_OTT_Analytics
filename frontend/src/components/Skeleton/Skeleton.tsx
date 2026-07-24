import { forwardRef } from "react";

import type { SkeletonProps } from "./Skeleton.types";

import {
    skeletonAnimationStyles,
    skeletonBaseClass,
    skeletonSectionStyles,
    skeletonStateStyles,
    skeletonVariantStyles,
} from "./Skeleton.styles";

const Skeleton = forwardRef<
    HTMLDivElement,
    SkeletonProps
>(
    (
        {
            variant = "text",
            animation = "pulse",
            width,
            height,
            lines = 1,
            loading = true,
            borderRadius,
            className = "",
            children,
            style,
            ...props
        },
        ref,
    ) => {
        if (!loading) {
            return <>{children}</>;
        }

        const classes = [
            skeletonBaseClass,
            skeletonVariantStyles[variant],
            skeletonAnimationStyles[String(animation) as keyof typeof skeletonAnimationStyles],
            skeletonStateStyles.loading,
            className,
        ]
            .filter(Boolean)
            .join(" ");

        return (
            <div
                ref={ref}
                className={classes}
                style={{
                    width,
                    height,
                    borderRadius,
                    ...style,
                }}
                {...props}
            >
                <div className={skeletonSectionStyles.container}>
                    {Array.from({ length: lines }).map((_, index) => (
                        <div
                            key={index}
                            className={skeletonSectionStyles.item}
                        />
                    ))}
                </div>
            </div>
        );
    },
);

Skeleton.displayName = "Skeleton";

export default Skeleton;