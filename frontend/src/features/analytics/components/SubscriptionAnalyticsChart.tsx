import { memo } from "react";

import {
    Card,
    CardContent,
    Typography,
} from "@mui/material";

import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
} from "recharts";

export interface SubscriptionAnalyticsItem {
    plan: string;
    users: number;
}

export interface SubscriptionAnalyticsChartProps {
    data: SubscriptionAnalyticsItem[];
}

const COLORS = [
    "#E50914",
    "#1976D2",
    "#2E7D32",
    "#ED6C02",
    "#9C27B0",
    "#00ACC1",
];

const SubscriptionAnalyticsChart = ({
    data,
}: SubscriptionAnalyticsChartProps) => {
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
                    Subscription Plans
                </Typography>

                <ResponsiveContainer
                    width="100%"
                    height={400}
                >
                    <PieChart>
                        <Pie
                            data={data}
                            dataKey="users"
                            nameKey="plan"
                            outerRadius={140}
                            label
                        >
                            {data.map((_, index) => (
                                <Cell
                                    key={index}
                                    fill={
                                        COLORS[
                                            index %
                                                COLORS.length
                                        ]
                                    }
                                />
                            ))}
                        </Pie>

                        <Tooltip />

                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    );
};

SubscriptionAnalyticsChart.displayName =
    "SubscriptionAnalyticsChart";

export default memo(
    SubscriptionAnalyticsChart,
);