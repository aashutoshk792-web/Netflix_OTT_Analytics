import { forwardRef } from "react";

import type { PageHeaderProps } from "./PageHeader.types";

import {
    pageHeaderBaseClass,
    pageHeaderSectionStyles,
    pageHeaderStateStyles,
} from "./PageHeader.styles";

const PageHeader = forwardRef<
    HTMLDivElement,
    PageHeaderProps
>(
    (
        {
            title,
            subtitle,
            breadcrumb,
            icon,
            extra,
            primaryAction,
            secondaryAction,
            className = "",
            ...props
        },
        ref,
    ) => {
        const classes = [
            pageHeaderBaseClass,
            breadcrumb
                ? pageHeaderStateStyles.hasBreadcrumb
                : "",
            primaryAction || secondaryAction
                ? pageHeaderStateStyles.hasActions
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
                <div className={pageHeaderSectionStyles.container}>
                    {breadcrumb && (
                        <div
                            className={
                                pageHeaderSectionStyles.breadcrumb
                            }
                        >
                            {breadcrumb}
                        </div>
                    )}

                    <div className={pageHeaderSectionStyles.header}>
                        <div className={pageHeaderSectionStyles.content}>
                            {icon && (
                                <div
                                    className={
                                        pageHeaderSectionStyles.icon
                                    }
                                >
                                    {icon}
                                </div>
                            )}

                            <h1
                                className={
                                    pageHeaderSectionStyles.title
                                }
                            >
                                {title}
                            </h1>

                            {subtitle && (
                                <p
                                    className={
                                        pageHeaderSectionStyles.subtitle
                                    }
                                >
                                    {subtitle}
                                </p>
                            )}

                            {extra && (
                                <div
                                    className={
                                        pageHeaderSectionStyles.extra
                                    }
                                >
                                    {extra}
                                </div>
                            )}
                        </div>

                        {(primaryAction ||
                            secondaryAction) && (
                            <div
                                className={
                                    pageHeaderSectionStyles.actions
                                }
                            >
                                {secondaryAction && (
                                    <button
                                        type="button"
                                        className={
                                            pageHeaderSectionStyles.secondaryAction
                                        }
                                        onClick={
                                            secondaryAction.onClick
                                        }
                                        disabled={
                                            secondaryAction.disabled ||
                                            secondaryAction.loading
                                        }
                                    >
                                        {secondaryAction.loading
                                            ? "Loading..."
                                            : secondaryAction.label}
                                    </button>
                                )}

                                {primaryAction && (
                                    <button
                                        type="button"
                                        className={
                                            pageHeaderSectionStyles.primaryAction
                                        }
                                        onClick={
                                            primaryAction.onClick
                                        }
                                        disabled={
                                            primaryAction.disabled ||
                                            primaryAction.loading
                                        }
                                    >
                                        {primaryAction.loading
                                            ? "Loading..."
                                            : primaryAction.label}
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        );
    },
);

PageHeader.displayName = "PageHeader";

export default PageHeader;