import type {
    DrawerAnchor,
    DrawerSize,
} from "./Drawer.types";

export const drawerBaseClass = "drawer";

export const drawerAnchorStyles: Record<
    DrawerAnchor,
    string
> = {
    left: "drawer-left",
    right: "drawer-right",
    top: "drawer-top",
    bottom: "drawer-bottom",
};

export const drawerSizeStyles: Record<
    DrawerSize,
    string
> = {
    small: "drawer-small",
    medium: "drawer-medium",
    large: "drawer-large",
    full: "drawer-full",
};

export const drawerStateStyles = {
    open: "drawer-open",
    loading: "drawer-loading",
    fullWidth: "drawer-full-width",
} as const;

export const drawerSectionStyles = {
    backdrop: "drawer-backdrop",
    container: "drawer-container",
    header: "drawer-header",
    body: "drawer-body",
    footer: "drawer-footer",
    closeButton: "drawer-close-button",
} as const;