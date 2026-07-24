import { memo } from "react";

import {
    Card,
    CardContent,
    Chip,
    Stack,
    Typography,
} from "@mui/material";

export interface StatsCardProps {
    title: string;
    value: string | number;
    subtitle?: string;
    trend?: "up" | "down" | "neutral";
    trendValue?: string;
}

const StatsCard = ({
    title,
    value,
    subtitle,
    trend = "neutral",
    trendValue,
}: StatsCardProps) => {
    const chipColor =
        trend === "up"
            ? "success"
            : trend === "down"
              ? "error"
              : "default";

    return (
        <Card
            sx={{
                height: "100%",
                borderRadius: 3,
                border: "1px solid",
                borderColor: "divider",
                boxShadow: 3,
            }}
        >
            <CardContent>
                <Stack spacing={2}>
                    <Typography
                        variant="subtitle2"
                        color="text.secondary"
                    >
                        {title}
                    </Typography>

                    <Typography
                        variant="h4"
                        sx={{
                            fontWeight: 700,
                        }}
                    >
                        {value}
                    </Typography>

                    {subtitle && (
                        <Typography
                            variant="body2"
                            color="text.secondary"
                        >
                            {subtitle}
                        </Typography>
                    )}

                    {trendValue && (
                        <Chip
                            size="small"
                            color={chipColor}
                            label={trendValue}
                            sx={{
                                width: "fit-content",
                            }}
                        />
                    )}
                </Stack>
            </CardContent>
        </Card>
    );
};

export default memo(StatsCard);