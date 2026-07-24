import type {
    EmptyStateProps,
    EmptyStateVariant,
} from "./EmptyState.types";

export const emptyStateBaseClass =
    "empty-state";

export const emptyStateVariantStyles: Record<
    EmptyStateVariant,
    string
> = {
    default: "empty-state-default",
    search: "empty-state-search",
    error: "empty-state-error",
    "no-data": "empty-state-no-data",
    offline: "empty-state-offline",
    "access-denied":
        "empty-state-access-denied",
};

export const emptyStateStateStyles = {
    fullHeight: "empty-state-full-height",
    centered: "empty-state-centered",
} as const;

export const emptyStateSectionStyles = {
    container: "empty-state-container",
    icon: "empty-state-icon",
    title: "empty-state-title",
    description:
        "empty-state-description",
    actions: "empty-state-actions",
} as const;

export type EmptyStateClassProps = Pick<
    EmptyStateProps,
    | "variant"
    | "fullHeight"
    | "centered"
>;