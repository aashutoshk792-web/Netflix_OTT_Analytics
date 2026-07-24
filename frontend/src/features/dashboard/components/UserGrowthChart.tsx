import { memo } from "react";

import {
    Alert,
    Box,
    Card,
    CardContent,
    Chip,
    CircularProgress,
    Divider,
    LinearProgress,
    Stack,
    Typography,
} from "@mui/material";

import { useDashboard } from "../hooks/useDashboard";

export interface UserGrowthChartProps {
    title?: string;
    targetUsers?: number;
}

const UserGrowthChart = ({
    title = "User Growth",
    targetUsers = 150000,
}: UserGrowthChartProps) => {
    const {
        data,
        isLoading,
        isError,
    } = useDashboard();

    if (isLoading) {
        return (
            <Card
                sx={{
                    height: "100%",
                    borderRadius: 3,
                }}
            >
                <CardContent
                    sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        minHeight: 320,
                    }}
                >
                    <CircularProgress />
                </CardContent>
            </Card>
        );
    }

    if (isError || !data) {
        return (
            <Card
                sx={{
                    height: "100%",
                    borderRadius: 3,
                }}
            >
                <CardContent>
                    <Alert severity="error">
                        Failed to load user growth.
                    </Alert>
                </CardContent>
            </Card>
        );
    }

    const totalUsers = data.kpis.total_users;

    const activeUsers = data.revenue.active_subscriptions;

    const monthlyGrowth = 8.4;

    const safeTotalUsers = Math.max(totalUsers, 1);

    const safeTargetUsers = Math.max(targetUsers, 1);

    const progress = Math.min(
        (safeTotalUsers / safeTargetUsers) * 100,
        100,
    );

    const activePercentage = Math.min(
        (activeUsers / safeTotalUsers) * 100,
        100,
    ).toFixed(1);

    return (
        <Card
            sx={{
                height: "100%",
                borderRadius: 3,
            }}
        >
            <CardContent>
                <Stack spacing={3}>
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                        }}
                    >
                        <Typography
                            variant="h6"
                            sx={{
                                fontWeight: 700,
                            }}
                        >
                            {title}
                        </Typography>

                        <Chip
                            label="LIVE"
                            color="error"
                            size="small"
                        />
                    </Box>

                    <Box>
                        <Typography
                            variant="h4"
                            sx={{
                                fontWeight: 700,
                            }}
                        >
                            {totalUsers.toLocaleString()}
                        </Typography>

                        <Typography
                            variant="body2"
                            sx={{
                                color: "text.secondary",
                            }}
                        >
                            Total Registered Users
                        </Typography>
                    </Box>

                    <LinearProgress
                        variant="determinate"
                        value={progress}
                        sx={{
                            height: 8,
                            borderRadius: 4,
                        }}
                    />

                    <Divider />

                    <Stack
                        direction="row"
                        sx={{
                            justifyContent: "space-between",
                        }}
                    >
                        <Typography
                            sx={{
                                color: "text.secondary",
                            }}
                        >
                            Monthly Growth
                        </Typography>

                        <Typography
                            sx={{
                                color: "success.main",
                                fontWeight: 600,
                            }}
                        >
                            +{monthlyGrowth.toFixed(1)}%
                        </Typography>
                    </Stack>

                    <Stack
                        direction="row"
                        sx={{
                            justifyContent: "space-between",
                        }}
                    >
                        <Typography
                            sx={{
                                color: "text.secondary",
                            }}
                        >
                            Active Users
                        </Typography>

                        <Typography
                            sx={{
                                fontWeight: 600,
                            }}
                        >
                            {activeUsers.toLocaleString()}
                        </Typography>
                    </Stack>

                    <Stack
                        direction="row"
                        sx={{
                            justifyContent: "space-between",
                        }}
                    >
                        <Typography
                            sx={{
                                color: "text.secondary",
                            }}
                        >
                            Active Ratio
                        </Typography>

                        <Typography
                            sx={{
                                fontWeight: 600,
                            }}
                        >
                            {activePercentage}%
                        </Typography>
                    </Stack>

                    <Stack
                        direction="row"
                        sx={{
                            justifyContent: "space-between",
                        }}
                    >
                        <Typography
                            sx={{
                                color: "text.secondary",
                            }}
                        >
                            Target Progress
                        </Typography>

                        <Typography
                            sx={{
                                fontWeight: 600,
                            }}
                        >
                            {progress.toFixed(1)}%
                        </Typography>
                    </Stack>
                </Stack>
            </CardContent>
        </Card>
    );
};

UserGrowthChart.displayName = "UserGrowthChart";

export default memo(UserGrowthChart);