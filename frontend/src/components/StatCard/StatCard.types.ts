import type {
    HTMLAttributes,
    ReactNode,
} from "react";

export type StatCardTrend =
    | "up"
    | "down"
    | "neutral";

export interface StatCardProps
    extends Omit<
        HTMLAttributes<HTMLDivElement>,
        "title"
    > {
    title: ReactNode;

    value: ReactNode;

    trend?: StatCardTrend;

    trendValue?: ReactNode;

    icon?: ReactNode;

    loading?: boolean;

    footer?: ReactNode;

    className?: string;
}