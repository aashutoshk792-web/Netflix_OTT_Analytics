import { memo } from "react";

import {
    Grid,
} from "@mui/material";

import StatsCard, {
    type DashboardStat,
} from "../../dashboard/components/StatsCard";

export interface AnalyticsStatsCardsProps {
    totalRevenue: number;
    totalUsers: number;
    totalContent: number;
    activeSubscriptions: number;
}

const AnalyticsStatsCards = ({
    totalRevenue,
    totalUsers,
    totalContent,
    activeSubscriptions,
}: AnalyticsStatsCardsProps) => {
    const stats: DashboardStat[] = [
        {
            id: "revenue",
            title: "Total Revenue",
            value: `$${totalRevenue.toLocaleString()}`,
            trend: "up",
            changePercentage: 12.4,
        },
        {
            id: "users",
            title: "Total Users",
            value: totalUsers,
            trend: "up",
            changePercentage: 8.6,
        },
        {
            id: "content",
            title: "Total Content",
            value: totalContent,
            trend: "up",
            changePercentage: 5.1,
        },
        {
            id: "subscriptions",
            title: "Active Subscribers",
            value: activeSubscriptions,
            trend: "up",
            changePercentage: 10.3,
        },
    ];

    return (
        <Grid
            container
            spacing={3}
        >
            {stats.map((stat) => (
                <Grid
                    key={stat.id}
                    size={{
                        xs: 12,
                        sm: 6,
                        lg: 3,
                    }}
                >
                    <StatsCard stat={stat} />
                </Grid>
            ))}
        </Grid>
    );
};

AnalyticsStatsCards.displayName =
    "AnalyticsStatsCards";

export default memo(
    AnalyticsStatsCards,
);