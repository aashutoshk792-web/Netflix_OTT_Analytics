import { memo } from "react";

import {
    Card,
    CardContent,
    Grid,
    Typography,
} from "@mui/material";

export interface WatchTimeHeatmapItem {
    day: string;
    hour: string;
    watch_time: number;
}

export interface WatchTimeHeatmapProps {
    data: WatchTimeHeatmapItem[];
}

const getBackgroundColor = (watchTime: number) => {
    if (watchTime >= 80) {
        return "#1B5E20";
    }

    if (watchTime >= 60) {
        return "#2E7D32";
    }

    if (watchTime >= 40) {
        return "#66BB6A";
    }

    if (watchTime >= 20) {
        return "#A5D6A7";
    }

    return "#E8F5E9";
};

const WatchTimeHeatmap = ({
    data,
}: WatchTimeHeatmapProps) => {
    return (
        <Card
            sx={{
                borderRadius: 3,
                height: "100%",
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
                    Watch Time Heatmap
                </Typography>

                <Grid
                    container
                    spacing={1}
                >
                    {data.map((item, index) => (
                        <Grid
                            key={`${item.day}-${item.hour}-${index}`}
                            size={{
                                xs: 3,
                                sm: 2,
                                md: 1,
                            }}
                        >
                            <Card
                                sx={{
                                    bgcolor: getBackgroundColor(
                                        item.watch_time,
                                    ),
                                    color: "#fff",
                                    textAlign: "center",
                                    p: 1,
                                }}
                            >
                                <Typography
                                    variant="caption"
                                    sx={{
                                        display: "block",
                                    }}
                                >
                                    {item.day}
                                </Typography>

                                <Typography
                                    variant="body2"
                                    sx={{
                                        fontWeight: 700,
                                    }}
                                >
                                    {item.hour}
                                </Typography>

                                <Typography
                                    variant="caption"
                                >
                                    {item.watch_time.toLocaleString()}
                                </Typography>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            </CardContent>
        </Card>
    );
};

WatchTimeHeatmap.displayName =
    "WatchTimeHeatmap";

export default memo(
    WatchTimeHeatmap,
);