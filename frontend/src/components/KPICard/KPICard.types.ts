import type {
    HTMLAttributes,
    ReactNode,
} from "react";

export type KPITrend =
    | "up"
    | "down"
    | "neutral";

export interface KPICardProps
    extends Omit<
        HTMLAttributes<HTMLDivElement>,
        "title"
    > {
    title: ReactNode;

    value: ReactNode;

    subtitle?: ReactNode;

    trend?: KPITrend;

    trendValue?: ReactNode;

    icon?: ReactNode;

    loading?: boolean;

    footer?: ReactNode;

    className?: string;
}