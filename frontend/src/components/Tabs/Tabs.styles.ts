import type {
    TabsProps,
    TabsVariant,
} from "./Tabs.types";

export const tabsBaseClass =
    "tabs";

export const tabsVariantStyles: Record<
    TabsVariant,
    string
> = {
    standard: "tabs-standard",
    outlined: "tabs-outlined",
    contained: "tabs-contained",
};

export const tabsStateStyles = {
    fullWidth: "tabs-full-width",
    centered: "tabs-centered",
} as const;

export const tabsSectionStyles = {
    container: "tabs-container",
    list: "tabs-list",
    tab: "tabs-tab",
    activeTab: "tabs-active-tab",
    icon: "tabs-icon",
    badge: "tabs-badge",
} as const;

export type TabsClassProps = Pick<
    TabsProps,
    | "variant"
    | "fullWidth"
    | "centered"
>;