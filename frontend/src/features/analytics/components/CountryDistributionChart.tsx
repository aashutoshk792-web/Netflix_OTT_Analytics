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

export interface CountryDistributionItem {
    country: string;
    total_users: number;
}

export interface CountryDistributionChartProps {
    data: CountryDistributionItem[];
}

const COLORS = [
    "#1976d2",
    "#2e7d32",
    "#ed6c02",
    "#9c27b0",
    "#d32f2f",
    "#0288d1",
    "#7b1fa2",
    "#00897b",
    "#f57c00",
    "#5d4037",
];

const CountryDistributionChart = ({
    data,
}: CountryDistributionChartProps) => {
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
                    Country Distribution
                </Typography>

                <ResponsiveContainer
                    width="100%"
                    height={400}
                >
                    <PieChart>
                        <Pie
                            data={data}
                            dataKey="total_users"
                            nameKey="country"
                            cx="50%"
                            cy="50%"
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

CountryDistributionChart.displayName =
    "CountryDistributionChart";

export default memo(
    CountryDistributionChart,
);