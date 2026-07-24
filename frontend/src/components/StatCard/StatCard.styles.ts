import type {
    StatCardProps,
    StatCardTrend,
} from "./StatCard.types";

export const statCardBaseClass =
    "stat-card";

export const statCardTrendStyles: Record<
    StatCardTrend,
    string
> = {
    up: "stat-card-trend-up",
    down: "stat-card-trend-down",
    neutral: "stat-card-trend-neutral",
};

export const statCardStateStyles = {
    loading: "stat-card-loading",
} as const;

export const statCardSectionStyles = {
    container: "stat-card-container",
    header: "stat-card-header",
    title: "stat-card-title",
    value: "stat-card-value",
    trend: "stat-card-trend",
    icon: "stat-card-icon",
    footer: "stat-card-footer",
} as const;

export type StatCardClassProps = Pick<
    StatCardProps,
    | "trend"
    | "loading"
>;