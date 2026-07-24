import { memo } from "react";

import {
    Card,
    CardContent,
    Typography,
} from "@mui/material";

import {
    CartesianGrid,
    Line,
    LineChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

export interface RevenueTrendPoint {
    month: string;
    revenue: number;
}

export interface RevenueTrendChartProps {
    data: RevenueTrendPoint[];
}

const RevenueTrendChart = ({
    data,
}: RevenueTrendChartProps) => {
    return (
        <Card
            sx={{
                height: "100%",
                borderRadius: 3,
            }}
        >
            <CardContent>
                <Typography
                    variant="h6"
                    sx={{
                        fontWeight: 700,
                        mb: 3,
                    }}
                >
                    Revenue Trend
                </Typography>

                <ResponsiveContainer
                    width="100%"
                    height={400}
                >
                    <LineChart data={data}>
                        <CartesianGrid
                            strokeDasharray="3 3"
                        />

                        <XAxis
                            dataKey="month"
                        />

                        <YAxis />

                        <Tooltip
                            formatter={(value) => [
                                `$${Number(value).toLocaleString()}`,
                                "Revenue",
                            ]}
                        />

                        <Line
                            type="monotone"
                            dataKey="revenue"
                            stroke="#1976d2"
                            strokeWidth={3}
                            dot={{
                                r: 4,
                            }}
                            activeDot={{
                                r: 7,
                            }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    );
};

RevenueTrendChart.displayName =
    "RevenueTrendChart";

export default memo(RevenueTrendChart);