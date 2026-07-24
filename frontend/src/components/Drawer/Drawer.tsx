import { forwardRef } from "react";

import type { DrawerProps } from "./Drawer.types";

import {
    drawerAnchorStyles,
    drawerBaseClass,
    drawerSectionStyles,
    drawerSizeStyles,
    drawerStateStyles,
} from "./Drawer.styles";

const Drawer = forwardRef<
    HTMLDivElement,
    DrawerProps
>(
    (
        {
            open,
            children,
            title,
            description,
            footer,
            anchor = "right",
            size = "medium",
            loading = false,
            fullWidth = false,
            className = "",
            ...props
        },
        ref,
    ) => {
        if (!open) {
            return null;
        }

        const classes = [
            drawerBaseClass,
            drawerAnchorStyles[anchor],
            drawerSizeStyles[size],
            drawerStateStyles.open,
            loading
                ? drawerStateStyles.loading
                : "",
            fullWidth
                ? drawerStateStyles.fullWidth
                : "",
            className,
        ]
            .filter(Boolean)
            .join(" ");

        return (
            <div
                className={
                    drawerSectionStyles.backdrop
                }
            >
                <div
                    ref={ref}
                    className={classes}
                    {...props}
                >
                    {(title ||
                        description) && (
                        <div
                            className={
                                drawerSectionStyles.header
                            }
                        >
                            {title && (
                                <h2>{title}</h2>
                            )}

                            {description && (
                                <p>{description}</p>
                            )}
                        </div>
                    )}

                    <div
                        className={
                            drawerSectionStyles.body
                        }
                    >
                        {loading
                            ? "Loading..."
                            : children}
                    </div>

                    {footer && (
                        <div
                            className={
                                drawerSectionStyles.footer
                            }
                        >
                            {footer}
                        </div>
                    )}
                </div>
            </div>
        );
    },
);

Drawer.displayName = "Drawer";

export default Drawer;