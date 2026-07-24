import { memo } from "react";

import {
    Card,
    CardContent,
    Typography,
} from "@mui/material";

import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
} from "recharts";

export interface MonthlySubscribersItem {
    month: string;
    subscribers: number;
}

export interface MonthlySubscribersChartProps {
    data: MonthlySubscribersItem[];
}

const MonthlySubscribersChart = ({
    data,
}: MonthlySubscribersChartProps) => {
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
                    Monthly Subscribers
                </Typography>

                <ResponsiveContainer
                    width="100%"
                    height={400}
                >
                    <AreaChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" />

                        <XAxis dataKey="month" />

                        <YAxis />

                        <Tooltip
                            formatter={(value) => [
                                Number(value).toLocaleString(),
                                "Subscribers",
                            ]}
                        />

                        <Area
                            type="monotone"
                            dataKey="subscribers"
                            stroke="#4CAF50"
                            fill="#4CAF50"
                            fillOpacity={0.25}
                            strokeWidth={3}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    );
};

MonthlySubscribersChart.displayName =
    "MonthlySubscribersChart";

export default memo(
    MonthlySubscribersChart,
);