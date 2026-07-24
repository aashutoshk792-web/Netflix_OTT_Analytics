import { forwardRef } from "react";

import type { FilterPanelProps } from "./FilterPanel.types";

import {
    filterPanelBaseClass,
    filterPanelSectionStyles,
    filterPanelStateStyles,
} from "./FilterPanel.styles";

const FilterPanel = forwardRef<
    HTMLDivElement,
    FilterPanelProps
>(
    (
        {
            sections,
            selectedValues,
            onChange,
            loading = false,
            disabled = false,
            searchable = false,
            collapsible = false,
            className = "",
            ...props
        },
        ref,
    ) => {
        const classes = [
            filterPanelBaseClass,
            loading
                ? filterPanelStateStyles.loading
                : "",
            disabled
                ? filterPanelStateStyles.disabled
                : "",
            searchable
                ? filterPanelStateStyles.searchable
                : "",
            collapsible
                ? filterPanelStateStyles.collapsible
                : "",
            className,
        ]
            .filter(Boolean)
            .join(" ");

        const toggleValue = (value: string) => {
            if (disabled) {
                return;
            }

            if (selectedValues.includes(value)) {
                onChange(
                    selectedValues.filter(
                        (item) => item !== value,
                    ),
                );
            } else {
                onChange([
                    ...selectedValues,
                    value,
                ]);
            }
        };

        return (
            <div
                ref={ref}
                className={classes}
                {...props}
            >
                <div
                    className={
                        filterPanelSectionStyles.container
                    }
                >
                    {sections.map((section) => (
                        <div
                            key={section.id}
                            className={
                                filterPanelSectionStyles.section
                            }
                        >
                            <h3
                                className={
                                    filterPanelSectionStyles.title
                                }
                            >
                                {section.title}
                            </h3>

                            <div
                                className={
                                    filterPanelSectionStyles.options
                                }
                            >
                                {section.options.map(
                                    (option) => (
                                        <label
                                            key={option.value}
                                            className={
                                                filterPanelSectionStyles.option
                                            }
                                        >
                                            <input
                                                type="checkbox"
                                                className={
                                                    filterPanelSectionStyles.checkbox
                                                }
                                                checked={selectedValues.includes(
                                                    option.value,
                                                )}
                                                disabled={
                                                    disabled ||
                                                    option.disabled
                                                }
                                                onChange={() =>
                                                    toggleValue(
                                                        option.value,
                                                    )
                                                }
                                            />

                                            {option.label}
                                        </label>
                                    ),
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    },
);

FilterPanel.displayName = "FilterPanel";

export default FilterPanel;