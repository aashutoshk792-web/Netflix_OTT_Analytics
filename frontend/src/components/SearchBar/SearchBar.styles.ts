import type {
    SearchBarProps,
    SearchBarSize,
} from "./SearchBar.types";

export const searchBarBaseClass =
    "search-bar";

export const searchBarSizeStyles: Record<
    SearchBarSize,
    string
> = {
    small: "search-bar-small",
    medium: "search-bar-medium",
    large: "search-bar-large",
};

export const searchBarStateStyles = {
    loading: "search-bar-loading",
    disabled: "search-bar-disabled",
    focused: "search-bar-focused",
} as const;

export const searchBarSectionStyles = {
    container: "search-bar-container",
    input: "search-bar-input",
    startIcon: "search-bar-start-icon",
    endIcon: "search-bar-end-icon",
    clearButton: "search-bar-clear-button",
} as const;

export type SearchBarClassProps = Pick<
    SearchBarProps,
    | "size"
    | "loading"
    | "disabled"
>;