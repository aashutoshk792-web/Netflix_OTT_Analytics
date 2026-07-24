import { memo } from "react";

import {
    Alert,
    Box,
    Card,
    CardContent,
    Chip,
    Divider,
    Skeleton,
    Stack,
    Typography,
} from "@mui/material";

import {
    Line,
    LineChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

import { useRevenueTrend } from "../hooks/useDashboard";

export interface RevenuePoint {
    month: string;
    revenue: number;
}

export interface RevenueChartProps {
    title?: string;
    revenue?: number;
    target?: number;
    growth?: number;
    data?: RevenuePoint[];
}

const defaultChartData: RevenuePoint[] = [
    { month: "Jan", revenue: 1800000 },
    { month: "Feb", revenue: 1950000 },
    { month: "Mar", revenue: 2100000 },
    { month: "Apr", revenue: 2250000 },
    { month: "May", revenue: 2450000 },
    { month: "Jun", revenue: 2800000 },
];

const RevenueChart = ({
    title = "Monthly Revenue",
    revenue = 2_800_000,
    target = 3_500_000,
    growth = 12.4,
    data = defaultChartData,
}: RevenueChartProps) => {
    const {
        data: revenueTrend,
        isLoading,
        isError,
    } = useRevenueTrend();

    const progress = Math.min(
        (revenue / target) * 100,
        100,
    );

    const chartData =
        revenueTrend &&
        revenueTrend.length > 0
            ? revenueTrend
            : data;

    if (isLoading) {
        return (
            <Card
                sx={{
                    height: "100%",
                    borderRadius: 3,
                }}
            >
                <CardContent>
                    <Stack spacing={3}>
                        <Skeleton
                            variant="text"
                            width={220}
                            height={40}
                        />

                        <Skeleton
                            variant="text"
                            width={160}
                            height={32}
                        />

                        <Skeleton
                            variant="rounded"
                            height={280}
                        />
                    </Stack>
                </CardContent>
            </Card>
        );
    }

    if (isError) {
        return (
            <Card
                sx={{
                    borderRadius: 3,
                }}
            >
                <CardContent>
                    <Alert severity="error">
                        Unable to load revenue trend.
                    </Alert>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card
            sx={{
                height: "100%",
                borderRadius: 3,
            }}
        >
            <CardContent>
                <Stack spacing={3}>
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                        }}
                    >
                        <Typography
                            variant="h6"
                            sx={{
                                fontWeight: 700,
                            }}
                        >
                            {title}
                        </Typography>

                        <Chip
                            label="LIVE"
                            color="success"
                            size="small"
                        />
                    </Box>

                    <Box>
                        <Typography
                            variant="h4"
                            sx={{
                                fontWeight: 700,
                            }}
                        >
                            ${revenue.toLocaleString()}
                        </Typography>

                        <Typography
                            variant="body2"
                            color="text.secondary"
                        >
                            Monthly Target: $
                            {target.toLocaleString()}
                        </Typography>
                    </Box>

                    <Box
                        sx={{
                            width: "100%",
                            height: 280,
                        }}
                    >
                        <ResponsiveContainer
                            width="100%"
                            height="100%"
                        >
                            <LineChart data={chartData}>
                                <XAxis dataKey="month" />

                                <YAxis />

                                <Tooltip />

                                <Line
                                    type="monotone"
                                    dataKey="revenue"
                                    stroke="#1976d2"
                                    strokeWidth={3}
                                    dot={{
                                        r: 4,
                                    }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </Box>

                    <Divider />

                    <Stack
                        direction="row"
                        sx={{
                            justifyContent:
                                "space-between",
                        }}
                    >
                        <Typography
                            variant="body2"
                            color="text.secondary"
                        >
                            Progress
                        </Typography>

                        <Typography
                            variant="body2"
                            sx={{
                                fontWeight: 600,
                            }}
                        >
                            {progress.toFixed(1)}%
                        </Typography>
                    </Stack>

                    <Stack
                        direction="row"
                        sx={{
                            justifyContent:
                                "space-between",
                        }}
                    >
                        <Typography
                            variant="body2"
                            color="text.secondary"
                        >
                            Growth
                        </Typography>

                        <Typography
                            variant="body2"
                            color={
                                growth >= 0
                                    ? "success.main"
                                    : "error.main"
                            }
                            sx={{
                                fontWeight: 600,
                            }}
                        >
                            {growth >= 0
                                ? "+"
                                : ""}
                            {growth.toFixed(1)}%
                        </Typography>
                    </Stack>
                </Stack>
            </CardContent>
        </Card>
    );
};

RevenueChart.displayName = "RevenueChart";

export default memo(RevenueChart);