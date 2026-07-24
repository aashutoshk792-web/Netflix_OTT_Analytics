import type {
    FilterPanelProps,
} from "./FilterPanel.types";

export const filterPanelBaseClass =
    "filter-panel";

export const filterPanelStateStyles = {
    loading: "filter-panel-loading",
    disabled: "filter-panel-disabled",
    searchable: "filter-panel-searchable",
    collapsible: "filter-panel-collapsible",
} as const;

export const filterPanelSectionStyles = {
    container: "filter-panel-container",
    section: "filter-panel-section",
    header: "filter-panel-header",
    title: "filter-panel-title",
    options: "filter-panel-options",
    option: "filter-panel-option",
    checkbox: "filter-panel-checkbox",
    search: "filter-panel-search",
} as const;

export type FilterPanelClassProps = Pick<
    FilterPanelProps,
    | "loading"
    | "disabled"
    | "searchable"
    | "collapsible"
>;