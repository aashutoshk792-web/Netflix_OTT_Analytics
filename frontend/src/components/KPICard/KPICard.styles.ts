import type {
    KPICardProps,
    KPITrend,
} from "./KPICard.types";

export const kpiCardBaseClass =
    "kpi-card";

export const kpiCardTrendStyles: Record<
    KPITrend,
    string
> = {
    up: "kpi-card-trend-up",
    down: "kpi-card-trend-down",
    neutral: "kpi-card-trend-neutral",
};

export const kpiCardStateStyles = {
    loading: "kpi-card-loading",
} as const;

export const kpiCardSectionStyles = {
    container: "kpi-card-container",
    header: "kpi-card-header",
    title: "kpi-card-title",
    subtitle: "kpi-card-subtitle",
    value: "kpi-card-value",
    trend: "kpi-card-trend",
    icon: "kpi-card-icon",
    footer: "kpi-card-footer",
} as const;

export type KPICardClassProps = Pick<
    KPICardProps,
    | "trend"
    | "loading"
>;