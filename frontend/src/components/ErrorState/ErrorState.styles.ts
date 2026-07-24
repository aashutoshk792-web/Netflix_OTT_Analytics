import type {
    ErrorStateProps,
    ErrorStateVariant,
} from "./ErrorState.types";

export const errorStateBaseClass =
    "error-state";

export const errorStateVariantStyles: Record<
    ErrorStateVariant,
    string
> = {
    default: "error-state-default",
    network: "error-state-network",
    server: "error-state-server",
    permission: "error-state-permission",
    "not-found": "error-state-not-found",
    timeout: "error-state-timeout",
};

export const errorStateStateStyles = {
    fullHeight: "error-state-full-height",
    centered: "error-state-centered",
} as const;

export const errorStateSectionStyles = {
    container: "error-state-container",
    icon: "error-state-icon",
    title: "error-state-title",
    description: "error-state-description",
    actions: "error-state-actions",
} as const;

export type ErrorStateClassProps = Pick<
    ErrorStateProps,
    | "variant"
    | "fullHeight"
    | "centered"
>;