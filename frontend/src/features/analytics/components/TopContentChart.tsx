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

export interface TopContentItem {
    title: string;
    watch_time: number;
}

export interface TopContentChartProps {
    data: TopContentItem[];
}

const TopContentChart = ({
    data,
}: TopContentChartProps) => {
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
                    Top Content Performance
                </Typography>

                <ResponsiveContainer
                    width="100%"
                    height={400}
                >
                    <BarChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" />

                        <XAxis
                            dataKey="title"
                            angle={-20}
                            textAnchor="end"
                            interval={0}
                        />

                        <YAxis />

                        <Tooltip
                            formatter={(value) => [
                                Number(value).toLocaleString(),
                                "Watch Time",
                            ]}
                        />

                        <Bar
                            dataKey="watch_time"
                            fill="#E50914"
                            radius={[6, 6, 0, 0]}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    );
};

TopContentChart.displayName =
    "TopContentChart";

export default memo(TopContentChart);