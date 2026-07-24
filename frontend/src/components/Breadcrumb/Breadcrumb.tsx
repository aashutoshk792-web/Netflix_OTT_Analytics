import { forwardRef } from "react";

import type { BreadcrumbProps } from "./Breadcrumb.types";

import {
    breadcrumbBaseClass,
    breadcrumbSectionStyles,
    breadcrumbStateStyles,
} from "./Breadcrumb.styles";

const Breadcrumb = forwardRef<
    HTMLDivElement,
    BreadcrumbProps
>(
    (
        {
            items,
            separator = "/",
            showHomeIcon = false,
            className = "",
            ...props
        },
        ref,
    ) => {
        const classes = [
            breadcrumbBaseClass,
            showHomeIcon
                ? breadcrumbStateStyles.showHomeIcon
                : "",
            className,
        ]
            .filter(Boolean)
            .join(" ");

        return (
            <nav
                ref={ref}
                className={classes}
                {...props}
            >
                <ol className={breadcrumbSectionStyles.list}>
                    {items.map((item, index) => (
                        <li
                            key={item.id}
                            className={breadcrumbSectionStyles.item}
                        >
                            {item.icon && (
                                <span className={breadcrumbSectionStyles.icon}>
                                    {item.icon}
                                </span>
                            )}

                            {item.href && !item.disabled ? (
                                <a
                                    href={item.href}
                                    className={breadcrumbSectionStyles.link}
                                >
                                    {item.label}
                                </a>
                            ) : (
                                <span
                                    className={breadcrumbSectionStyles.current}
                                >
                                    {item.label}
                                </span>
                            )}

                            {index < items.length - 1 && (
                                <span
                                    className={
                                        breadcrumbSectionStyles.separator
                                    }
                                >
                                    {separator}
                                </span>
                            )}
                        </li>
                    ))}
                </ol>
            </nav>
        );
    },
);

Breadcrumb.displayName = "Breadcrumb";

export default Breadcrumb;