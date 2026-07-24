import { forwardRef } from "react";

import type { TabsProps } from "./Tabs.types";

import {
    tabsBaseClass,
    tabsSectionStyles,
    tabsStateStyles,
    tabsVariantStyles,
} from "./Tabs.styles";

const Tabs = forwardRef<
    HTMLDivElement,
    TabsProps
>(
    (
        {
            items,
            value,
            onChange,
            variant = "standard",
            fullWidth = false,
            centered = false,
            className = "",
            ...props
        },
        ref,
    ) => {
        const classes = [
            tabsBaseClass,
            tabsVariantStyles[variant],
            fullWidth
                ? tabsStateStyles.fullWidth
                : "",
            centered
                ? tabsStateStyles.centered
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
                <div className={tabsSectionStyles.container}>
                    <div className={tabsSectionStyles.list}>
                        {items.map((item) => (
                            <button
                                key={item.id}
                                type="button"
                                className={
                                    item.id === value
                                        ? tabsSectionStyles.activeTab
                                        : tabsSectionStyles.tab
                                }
                                disabled={item.disabled}
                                onClick={() =>
                                    onChange(item.id)
                                }
                            >
                                {item.icon && (
                                    <span
                                        className={
                                            tabsSectionStyles.icon
                                        }
                                    >
                                        {item.icon}
                                    </span>
                                )}

                                {item.label}

                                {item.badge && (
                                    <span
                                        className={
                                            tabsSectionStyles.badge
                                        }
                                    >
                                        {item.badge}
                                    </span>
                                )}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        );
    },
);

Tabs.displayName = "Tabs";

export default Tabs;