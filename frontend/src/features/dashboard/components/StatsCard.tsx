import { memo } from "react";

import {
    Box,
    Card,
    CardContent,
    Chip,
    Stack,
    Typography,
} from "@mui/material";

import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import MovieIcon from "@mui/icons-material/Movie";
import SubscriptionsIcon from "@mui/icons-material/Subscriptions";
import AccessTimeFilledIcon from "@mui/icons-material/AccessTimeFilled";

export interface DashboardStat {
    id: string;
    title: string;
    value: string | number;
    trend: "up" | "down" | "neutral";
    changePercentage: number;
}

export interface StatsCardProps {
    stat: DashboardStat;
}

const getIcon = (id: string) => {
    switch (id) {
        case "users":
            return <PeopleAltIcon color="error" />;

        case "content":
            return <MovieIcon color="primary" />;

        case "subscriptions":
            return <SubscriptionsIcon color="success" />;

        case "watch":
            return <AccessTimeFilledIcon color="warning" />;

        default:
            return <PeopleAltIcon color="disabled" />;
    }
};

const formatValue = (
    value: string | number,
): string => {
    if (typeof value === "number") {
        return value.toLocaleString();
    }

    return value;
};

const StatsCard = ({
    stat,
}: StatsCardProps) => {
    const chipColor =
        stat.trend === "up"
            ? "success"
            : stat.trend === "down"
              ? "error"
              : "default";

    return (
        <Card
            elevation={0}
            sx={{
                height: "100%",
                borderRadius: 3,
                transition: "0.25s",
                "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: 6,
                },
            }}
        >
            <CardContent>
                <Stack spacing={2.5}>
                    <Box
                        sx={{
                            width: 52,
                            height: 52,
                            borderRadius: 3,
                            bgcolor: "action.hover",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        {getIcon(stat.id)}
                    </Box>

                    <Typography
                        variant="subtitle2"
                        color="text.secondary"
                    >
                        {stat.title}
                    </Typography>

                    <Typography
                        variant="h4"
                        sx={{
                            fontWeight: 700,
                        }}
                    >
                        {formatValue(stat.value)}
                    </Typography>

                    <Chip
                        size="small"
                        color={chipColor}
                        label={`${stat.changePercentage}%`}
                        sx={{
                            width: "fit-content",
                            fontWeight: 600,
                        }}
                    />
                </Stack>
            </CardContent>
        </Card>
    );
};

StatsCard.displayName = "StatsCard";

export default memo(StatsCard);