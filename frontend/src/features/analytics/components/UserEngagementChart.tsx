import { memo } from "react";

import {
    Card,
    CardContent,
    Typography,
} from "@mui/material";

import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
} from "recharts";

export interface UserEngagementItem {
    user_id: number;
    user_name: string;
    total_watch_time: number;
}

export interface UserEngagementChartProps {
    data: UserEngagementItem[];
}

const UserEngagementChart = ({
    data,
}: UserEngagementChartProps) => {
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
                    User Engagement
                </Typography>

                <ResponsiveContainer
                    width="100%"
                    height={400}
                >
                    <BarChart data={data}>
                        <CartesianGrid
                            strokeDasharray="3 3"
                        />

                        <XAxis
                            dataKey="user_name"
                        />

                        <YAxis />

                        <Tooltip
                            formatter={(value) => [
                                Number(value).toLocaleString(),
                                "Watch Time",
                            ]}
                        />

                        <Bar
                            dataKey="total_watch_time"
                            fill="#1976d2"
                            radius={[6, 6, 0, 0]}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    );
};

UserEngagementChart.displayName =
    "UserEngagementChart";

export default memo(
    UserEngagementChart,
);