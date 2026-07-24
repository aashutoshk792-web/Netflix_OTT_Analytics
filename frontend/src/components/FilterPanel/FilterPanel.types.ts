import type {
    HTMLAttributes,
    ReactNode,
} from "react";

export interface FilterOption {
    label: string;

    value: string;

    disabled?: boolean;
}

export interface FilterSection {
    id: string;

    title: string;

    options: FilterOption[];

    multiple?: boolean;
}

export interface FilterPanelProps
    extends Omit<
        HTMLAttributes<HTMLDivElement>,
        "onChange"
    > {
    sections: FilterSection[];

    selectedValues: string[];

    onChange: (
        values: string[],
    ) => void;

    loading?: boolean;

    disabled?: boolean;

    searchable?: boolean;

    collapsible?: boolean;

    className?: string;

    children?: ReactNode;
}