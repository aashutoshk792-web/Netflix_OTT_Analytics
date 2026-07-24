import { memo, useMemo } from "react";

import {
    Alert,
    Box,
    Card,
    CardContent,
    CircularProgress,
    Typography,
} from "@mui/material";

import {
    Chart as ChartJS,
    CategoryScale,
    Filler,
    Legend,
    LineElement,
    LinearScale,
    PointElement,
    Tooltip,
    type ChartData,
    type ChartOptions,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend,
    Filler,
);

export interface AnalyticsChartProps {
    title: string;
    data: ChartData<"line">;
    loading?: boolean;
    error?: boolean;
    emptyMessage?: string;
}

const AnalyticsChart = ({
    title,
    data,
    loading = false,
    error = false,
    emptyMessage = "No analytics data available.",
}: AnalyticsChartProps) => {
    const chartOptions = useMemo<ChartOptions<"line">>(
        () => ({
            responsive: true,
            maintainAspectRatio: false,

            interaction: {
                mode: "index",
                intersect: false,
            },

            plugins: {
                legend: {
                    display: true,
                    position: "bottom",
                },

                tooltip: {
                    enabled: true,
                },
            },

            elements: {
                line: {
                    tension: 0.35,
                },

                point: {
                    radius: 3,
                    hoverRadius: 6,
                },
            },

            scales: {
                x: {
                    grid: {
                        display: false,
                    },
                },

                y: {
                    beginAtZero: true,
                },
            },
        }),
        [],
    );

    const hasData =
        data.datasets.length > 0 &&
        data.datasets.some(
            (dataset) => dataset.data.length > 0,
        );

    return (
        <Card
            elevation={0}
            sx={{
                borderRadius: 3,
                border: "1px solid",
                borderColor: "divider",
            }}
        >
            <CardContent>
                <Typography
                    variant="h6"
                    sx={{
                        fontWeight: 700,
                        mb: 2,
                    }}
                >
                    {title}
                </Typography>

                <Box
                    sx={{
                        height: 350,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                    }}
                >
                    {loading ? (
                        <CircularProgress />
                    ) : error ? (
                        <Alert severity="error">
                            Failed to load analytics.
                        </Alert>
                    ) : hasData ? (
                        <Line
                            data={data}
                            options={chartOptions}
                        />
                    ) : (
                        <Typography
                            variant="body2"
                            color="text.secondary"
                        >
                            {emptyMessage}
                        </Typography>
                    )}
                </Box>
            </CardContent>
        </Card>
    );
};

AnalyticsChart.displayName = "AnalyticsChart";

export default memo(AnalyticsChart);