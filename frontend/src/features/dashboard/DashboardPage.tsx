import { memo } from "react";

import {
    Alert,
    Box,
    CircularProgress,
    Container,
    Grid,
} from "@mui/material";

import {
    DashboardHeader,
    RecentActivity,
    RevenueChart,
    StatsCard,
    TopContent,
    UserGrowthChart,
    useDashboard,
} from "../../features/dashboard";

const DashboardPage = () => {
    const {
        data,
        isLoading,
        isError,
        refetch,
        isFetching,
    } = useDashboard();

    if (isLoading) {
        return (
            <Box
                sx={{
                    minHeight: "100vh",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <CircularProgress />
            </Box>
        );
    }

    if (isError || !data) {
        return (
            <Container
                maxWidth="lg"
                sx={{ py: 6 }}
            >
                <Alert severity="error">
                    Unable to load dashboard analytics.
                </Alert>
            </Container>
        );
    }

    const stats = [
        {
            id: "users",
            title: "Total Users",
            value: data.kpis.total_users,
            trend: "up" as const,
            changePercentage: 8.5,
        },
        {
            id: "content",
            title: "Total Content",
            value: data.kpis.total_content,
            trend: "up" as const,
            changePercentage: 5.2,
        },
        {
            id: "subscriptions",
            title: "Subscriptions",
            value: data.kpis.total_subscriptions,
            trend: "up" as const,
            changePercentage: 11.7,
        },
        {
            id: "watch",
            title: "Watch Time",
            value: data.kpis.total_watch_time,
            trend: "up" as const,
            changePercentage: 14.3,
        },
    ];

    return (
        <Container
            maxWidth="xl"
            sx={{ py: 4 }}
        >
            <Box
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 4,
                }}
            >
                <DashboardHeader
                    title="Netflix Analytics Dashboard"
                    subtitle="Real-time platform analytics"
                    onRefresh={() => {
                        void refetch();
                    }}
                    isRefreshing={isFetching}
                />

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

                <Grid
                    container
                    spacing={3}
                >
                    <Grid
                        size={{
                            xs: 12,
                            lg: 8,
                        }}
                    >
                        <RevenueChart
                            revenue={data.revenue.total_revenue}
                            target={3500000}
                            growth={12.4}
                        />
                    </Grid>

                    <Grid
                        size={{
                            xs: 12,
                            lg: 4,
                        }}
                    >
                        <UserGrowthChart
                            title="User Growth"
                            targetUsers={150000}
                        />
                    </Grid>

                    <Grid
                        size={{
                            xs: 12,
                            lg: 6,
                        }}
                    >
                        <TopContent
                            items={data.top_content.map(
                                (item, index) => ({
                                    id: String(index + 1),
                                    title: item.title,
                                    category: "OTT Content",
                                    views: item.watch_time,
                                    rating: 9.5,
                                    completion: 95,
                                }),
                            )}
                        />
                    </Grid>

                    <Grid
                        size={{
                            xs: 12,
                            lg: 6,
                        }}
                    >
                        <RecentActivity />
                    </Grid>
                </Grid>
            </Box>
        </Container>
    );
};

DashboardPage.displayName = "DashboardPage";

export default memo(DashboardPage);