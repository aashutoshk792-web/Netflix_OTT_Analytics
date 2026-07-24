import { memo } from "react";

import {
    Alert,
    Avatar,
    Box,
    Card,
    CardContent,
    Chip,
    CircularProgress,
    Divider,
    List,
    ListItem,
    ListItemAvatar,
    ListItemText,
    Typography,
} from "@mui/material";

import { useDashboard } from "../hooks/useDashboard";

const RecentActivity = () => {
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
                        minHeight: 300,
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
                        Failed to load recent activity.
                    </Alert>
                </CardContent>
            </Card>
        );
    }

    const activities = data.top_content.map(
        (item, index) => ({
            id: String(index + 1),
            title: item.title,
            description: `${item.watch_time.toLocaleString()} watch minutes`,
            time: "Recently",
            status: "success" as const,
            user: item.title.charAt(0),
        }),
    );

    return (
        <Card
            sx={{
                height: "100%",
                borderRadius: 3,
            }}
        >
            <CardContent>
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        mb: 2,
                    }}
                >
                    <Typography
                        variant="h6"
                        sx={{
                            fontWeight: 700,
                        }}
                    >
                        Recent Activity
                    </Typography>

                    <Chip
                        label={`${activities.length} Events`}
                        color="primary"
                        size="small"
                    />
                </Box>

                {activities.length === 0 ? (
                    <Typography
                        color="text.secondary"
                        align="center"
                        sx={{ py: 5 }}
                    >
                        No recent activity found.
                    </Typography>
                ) : (
                    <List disablePadding>
                        {activities.map((activity, index) => (
                            <Box key={activity.id}>
                                <ListItem
                                    sx={{
                                        px: 0,
                                        py: 1.5,
                                    }}
                                >
                                    <ListItemAvatar>
                                        <Avatar>
                                            {activity.user}
                                        </Avatar>
                                    </ListItemAvatar>

                                    <ListItemText
                                        primary={activity.title}
                                        secondary={
                                            <>
                                                <Typography
                                                    component="span"
                                                    variant="body2"
                                                    color="text.secondary"
                                                    sx={{
                                                        display: "block",
                                                    }}
                                                >
                                                    {activity.description}
                                                </Typography>

                                                <Typography
                                                    component="span"
                                                    variant="caption"
                                                    color="text.secondary"
                                                    sx={{
                                                        display: "block",
                                                    }}
                                                >
                                                    {activity.time}
                                                </Typography>
                                            </>
                                        }
                                    />

                                    <Chip
                                        label={activity.status}
                                        size="small"
                                        color="success"
                                        variant="outlined"
                                    />
                                </ListItem>

                                {index !== activities.length - 1 && (
                                    <Divider />
                                )}
                            </Box>
                        ))}
                    </List>
                )}
            </CardContent>
        </Card>
    );
};

RecentActivity.displayName = "RecentActivity";

export default memo(RecentActivity);