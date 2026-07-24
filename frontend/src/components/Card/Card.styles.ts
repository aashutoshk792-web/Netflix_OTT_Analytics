import type {
    CardPadding,
    CardVariant,
} from "./Card.types";

export const cardBaseClass = "card";

export const cardVariantStyles: Record<
    CardVariant,
    string
> = {
    elevated: "card-elevated",
    outlined: "card-outlined",
    filled: "card-filled",
};

export const cardPaddingStyles: Record<
    CardPadding,
    string
> = {
    none: "card-padding-none",
    small: "card-padding-small",
    medium: "card-padding-medium",
    large: "card-padding-large",
};

export const cardStateStyles = {
    fullWidth: "card-full-width",
    loading: "card-loading",
    hoverable: "card-hoverable",
    clickable: "card-clickable",
} as const;

export const cardSectionStyles = {
    header: "card-header",
    body: "card-body",
    footer: "card-footer",
    actions: "card-actions",
} as const;