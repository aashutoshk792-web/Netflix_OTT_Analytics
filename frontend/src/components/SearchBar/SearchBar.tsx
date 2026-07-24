import { forwardRef } from "react";

import type { KeyboardEvent } from "react";

import type { SearchBarProps } from "./SearchBar.types";

import {
    searchBarBaseClass,
    searchBarSectionStyles,
    searchBarSizeStyles,
    searchBarStateStyles,
} from "./SearchBar.styles";

const SearchBar = forwardRef<
    HTMLInputElement,
    SearchBarProps
>(
    (
        {
            value,
            onChange,
            onSearch,
            placeholder = "Search...",
            size = "medium",
            loading = false,
            disabled = false,
            clearable = true,
            startIcon,
            endIcon,
            className = "",
            ...props
        },
        ref,
    ) => {
        const classes = [
            searchBarBaseClass,
            searchBarSizeStyles[size],
            loading
                ? searchBarStateStyles.loading
                : "",
            disabled
                ? searchBarStateStyles.disabled
                : "",
            className,
        ]
            .filter(Boolean)
            .join(" ");

        const handleKeyDown = (
            event: KeyboardEvent<HTMLInputElement>,
        ) => {
            if (event.key === "Enter") {
                onSearch?.(value);
            }
        };

        return (
            <div className={classes}>
                {startIcon && (
                    <span className={searchBarSectionStyles.startIcon}>
                        {startIcon}
                    </span>
                )}

                <input
                    ref={ref}
                    className={searchBarSectionStyles.input}
                    value={value}
                    placeholder={placeholder}
                    disabled={disabled}
                    onChange={(event) =>
                        onChange(event.target.value)
                    }
                    onKeyDown={handleKeyDown}
                    {...props}
                />

                {clearable &&
                    value &&
                    !disabled && (
                        <button
                            type="button"
                            className={searchBarSectionStyles.clearButton}
                            onClick={() => onChange("")}
                        >
                            ×
                        </button>
                    )}

                {endIcon && (
                    <span className={searchBarSectionStyles.endIcon}>
                        {endIcon}
                    </span>
                )}
            </div>
        );
    },
);

SearchBar.displayName = "SearchBar";

export default SearchBar;