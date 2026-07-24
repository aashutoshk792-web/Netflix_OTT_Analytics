import type {
    HTMLAttributes,
    ReactNode,
} from "react";

export interface TabItem {
    id: string;

    label: ReactNode;

    disabled?: boolean;

    icon?: ReactNode;

    badge?: ReactNode;
}

export type TabsVariant =
    | "standard"
    | "outlined"
    | "contained";

export interface TabsProps
    extends Omit<
        HTMLAttributes<HTMLDivElement>,
        "onChange"
    > {
    items: TabItem[];

    value: string;

    onChange: (
        value: string,
    ) => void;

    variant?: TabsVariant;

    fullWidth?: boolean;

    centered?: boolean;

    className?: string;
}