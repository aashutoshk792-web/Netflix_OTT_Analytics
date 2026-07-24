import type {
    LoaderProps,
} from "./Loader.types";

export const loaderBaseClass =
    "loader";

export const loaderVariantStyles = {
    spinner: "loader-spinner",
    dots: "loader-dots",
    pulse: "loader-pulse",
    bars: "loader-bars",
    ring: "loader-ring",
} as const;

export const loaderSizeStyles = {
    small: "loader-small",
    medium: "loader-medium",
    large: "loader-large",
} as const;

export const loaderStateStyles = {
    loading: "loader-loading",
    fullScreen: "loader-fullscreen",
    overlay: "loader-overlay",
    centered: "loader-centered",
} as const;

export const loaderSectionStyles = {
    container: "loader-container",
    indicator: "loader-indicator",
    label: "loader-label",
} as const;

export type LoaderClassProps = Pick<
    LoaderProps,
    | "variant"
    | "size"
    | "loading"
    | "fullScreen"
    | "overlay"
    | "centered"
>;