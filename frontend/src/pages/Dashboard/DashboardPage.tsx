import { memo } from "react";

import {
    Box,
    Grid,
} from "@mui/material";

import {
    ErrorState,
    Loader,
} from "../../components";

import {
    DashboardHeader,
    RevenueChart,
    UserGrowthChart,
    RecentActivity,
    TopContent,
} from "../../features/dashboard";

import KPICard from "../../components/KPICard";

const DashboardPage = () => {
    const isLoading = false;
    const hasError = false;

    if (isLoading) {
        return <Loader />;
    }

    if (hasError) {
        return (
            <ErrorState
                title="Unable to load dashboard"
                description="Please try again later."
            />
        );
    }

    return (
        <Box>
            <DashboardHeader
                title="Netflix OTT Analytics Dashboard"
                subtitle="Real-time platform insights and business metrics"
            />

            <Grid
                container
                spacing={3}
                sx={{ mt: 2 }}
            >
                <Grid
                    size={{
                        xs: 12,
                        md: 6,
                        xl: 3,
                    }}
                >
                    <KPICard
                        title="Total Users"
                        value="125,480"
                    />
                </Grid>

                <Grid
                    size={{
                        xs: 12,
                        md: 6,
                        xl: 3,
                    }}
                >
                    <KPICard
                        title="Active Subscriptions"
                        value="98,320"
                    />
                </Grid>

                <Grid
                    size={{
                        xs: 12,
                        md: 6,
                        xl: 3,
                    }}
                >
                    <KPICard
                        title="Content Library"
                        value="5,246"
                    />
                </Grid>

                <Grid
                    size={{
                        xs: 12,
                        md: 6,
                        xl: 3,
                    }}
                >
                    <KPICard
                        title="Monthly Revenue"
                        value="$2.80M"
                    />
                </Grid>

                <Grid
                    size={{
                        xs: 12,
                        lg: 8,
                    }}
                >
                    <RevenueChart />
                </Grid>

                <Grid
                    size={{
                        xs: 12,
                        lg: 4,
                    }}
                >
                    <UserGrowthChart />
                </Grid>

                <Grid
                    size={{
                        xs: 12,
                        lg: 6,
                    }}
                >
                    <TopContent />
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
    );
};

DashboardPage.displayName = "DashboardPage";

export default memo(DashboardPage);