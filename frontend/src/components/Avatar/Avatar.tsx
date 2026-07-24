import { forwardRef } from "react";

import type { AvatarProps } from "./Avatar.types";

import {
    avatarBaseClass,
    avatarSectionStyles,
    avatarShapeStyles,
    avatarSizeStyles,
    avatarStateStyles,
} from "./Avatar.styles";

const Avatar = forwardRef<
    HTMLDivElement,
    AvatarProps
>(
    (
        {
            src,
            alt,
            name,
            size = "md",
            shape = "circle",
            icon,
            fallback,
            loading = false,
            bordered = false,
            className = "",
            ...props
        },
        ref,
    ) => {
        const classes = [
            avatarBaseClass,
            avatarSizeStyles[size],
            avatarShapeStyles[shape],
            loading
                ? avatarStateStyles.loading
                : "",
            bordered
                ? avatarStateStyles.bordered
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
                <div
                    className={
                        avatarSectionStyles.container
                    }
                >
                    {src ? (
                        <img
                            src={src}
                            alt={alt ?? "Avatar"}
                            className={
                                avatarSectionStyles.image
                            }
                        />
                    ) : icon ? (
                        <div
                            className={
                                avatarSectionStyles.icon
                            }
                        >
                            {icon}
                        </div>
                    ) : (
                        <div
                            className={
                                avatarSectionStyles.fallback
                            }
                        >
                            {fallback ??
                                name?.charAt(0).toUpperCase() ??
                                "?"}
                        </div>
                    )}
                </div>
            </div>
        );
    },
);

Avatar.displayName = "Avatar";

export default Avatar;