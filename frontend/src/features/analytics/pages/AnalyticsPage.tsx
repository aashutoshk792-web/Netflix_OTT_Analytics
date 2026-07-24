import { memo } from "react";

import {
    Alert,
    Box,
    CircularProgress,
    Container,
    Grid,
    Typography,
} from "@mui/material";

import AnalyticsStatsCards from "../components/AnalyticsStatsCards";
import RevenueTrendChart from "../components/RevenueTrendChart";
import CountryDistributionChart from "../components/CountryDistributionChart";
import GenreAnalyticsChart from "../components/GenreAnalyticsChart";
import SubscriptionAnalyticsChart from "../components/SubscriptionAnalyticsChart";
import UserEngagementChart from "../components/UserEngagementChart";
import TopContentChart from "../components/TopContentChart";
import MonthlySubscribersChart from "../components/MonthlySubscribersChart";
import WatchTimeHeatmap from "../components/WatchTimeHeatmap";
import UserRetentionCard from "../components/UserRetentionCard";

import { useAnalytics } from "../hooks/useAnalytics";

const AnalyticsPage = () => {
    const {
        data,
        isLoading,
        isError,
    } = useAnalytics();

    if (isLoading) {
        return (
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    minHeight: "80vh",
                }}
            >
                <CircularProgress />
            </Box>
        );
    }

    if (isError || !data) {
        return (
            <Container maxWidth="xl">
                <Alert severity="error">
                    Failed to load analytics.
                </Alert>
            </Container>
        );
    }

    return (
        <Container
            maxWidth="xl"
            sx={{
                py: 4,
            }}
        >
            <Typography
                variant="h4"
                sx={{
                    fontWeight: 700,
                    mb: 4,
                }}
            >
                Analytics Dashboard
            </Typography>

            <Grid
                container
                spacing={3}
            >
                {/* Stats Cards */}
                <Grid size={12}>
                    <AnalyticsStatsCards
                        totalRevenue={
                            data.summary.revenue.total_revenue
                        }
                        totalUsers={
                            data.summary.kpis.total_users
                        }
                        totalContent={
                            data.summary.kpis.total_content
                        }
                        activeSubscriptions={
                            data.summary.revenue.active_subscriptions
                        }
                    />
                </Grid>

                {/* Revenue Trend */}
                <Grid
                    size={{
                        xs: 12,
                        lg: 6,
                    }}
                >
                    <RevenueTrendChart
                        data={data.revenueTrend}
                    />
                </Grid>

                {/* Country Distribution */}
                <Grid
                    size={{
                        xs: 12,
                        lg: 6,
                    }}
                >
                    <CountryDistributionChart
                        data={data.countries}
                    />
                </Grid>

                {/* Genre Analytics */}
                <Grid
                    size={{
                        xs: 12,
                        lg: 6,
                    }}
                >
                    <GenreAnalyticsChart
                        data={data.genres}
                    />
                </Grid>

                {/* Subscription Analytics */}
                <Grid
                    size={{
                        xs: 12,
                        lg: 6,
                    }}
                >
                    <SubscriptionAnalyticsChart
                        data={data.subscriptions}
                    />
                </Grid>

                {/* User Engagement */}
                <Grid size={12}>
                    <UserEngagementChart
                        data={data.userEngagement}
                    />
                </Grid>

                {/* Top Content */}
                <Grid size={12}>
                    <TopContentChart
                        data={data.topContent}
                    />
                </Grid>

                {/* Monthly Subscribers */}
                <Grid size={12}>
                    <MonthlySubscribersChart
                        data={data.monthlySubscribers}
                    />
                </Grid>

                {/* User Retention */}
                <Grid size={12}>
                    <UserRetentionCard
                        newUsers={
                            data.userRetention.new_users
                        }
                        returningUsers={
                            data.userRetention.returning_users
                        }
                        retentionRate={
                            data.userRetention.retention_rate
                        }
                    />
                </Grid>

                {/* Watch Time Heatmap */}
                <Grid size={12}>
                    <WatchTimeHeatmap
                        data={data.watchTimeHeatmap}
                    />
                </Grid>
            </Grid>
        </Container>
    );
};

AnalyticsPage.displayName = "AnalyticsPage";

export default memo(AnalyticsPage);