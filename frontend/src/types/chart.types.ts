export type ChartType =
    | "line"
    | "bar"
    | "pie"
    | "doughnut"
    | "area";

export interface ChartDataPoint {
    label: string;

    value: number;
}

export interface ChartDataset {
    label: string;

    data: number[];

    borderColor?: string;

    backgroundColor?: string;

    borderWidth?: number;

    fill?: boolean;

    tension?: number;

    hidden?: boolean;
}

export interface ChartSeries {
    labels: string[];

    datasets: ChartDataset[];
}

export interface ChartAxis {
    title?: string;

    min?: number;

    max?: number;
}

export interface ChartOptions {
    responsive?: boolean;

    maintainAspectRatio?: boolean;

    showLegend?: boolean;

    showTooltip?: boolean;

    stacked?: boolean;

    xAxis?: ChartAxis;

    yAxis?: ChartAxis;
}

export interface ChartConfig {
    type: ChartType;

    data: ChartSeries;

    options?: ChartOptions;
}