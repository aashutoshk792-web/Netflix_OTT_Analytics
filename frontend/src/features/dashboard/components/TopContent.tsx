import { memo } from "react";

import {
    Avatar,
    Box,
    Card,
    CardContent,
    Chip,
    Divider,
    LinearProgress,
    List,
    ListItem,
    ListItemAvatar,
    ListItemText,
    Stack,
    Typography,
} from "@mui/material";

export interface TopContentItem {
    id: string;
    title: string;
    category?: string;
    views?: number;
    rating?: number;
    completion?: number;
}

export interface TopContentProps {
    title?: string;
    items?: TopContentItem[];
}

const defaultItems: TopContentItem[] = [
    {
        id: "1",
        title: "Stranger Things",
        category: "Series",
        views: 1523400,
        rating: 9.4,
        completion: 96,
    },
];

const TopContent = ({
    title = "Top Content",
    items = defaultItems,
}: TopContentProps) => {
    if (items.length === 0) {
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
                        }}
                    >
                        {title}
                    </Typography>

                    <Typography
                        color="text.secondary"
                        sx={{ mt: 3 }}
                    >
                        No content available.
                    </Typography>
                </CardContent>
            </Card>
        );
    }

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
                        mb: 3,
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
                        label={`${items.length} Items`}
                        color="success"
                        size="small"
                    />
                </Box>

                <List disablePadding>
                    {items.map((item, index) => (
                        <Box key={item.id}>
                            <ListItem
                                sx={{
                                    px: 0,
                                    py: 1.5,
                                    transition: "0.25s",
                                    borderRadius: 2,
                                    "&:hover": {
                                        bgcolor: "action.hover",
                                    },
                                }}
                            >
                                <ListItemAvatar>
                                    <Avatar
                                        sx={{
                                            fontWeight: 700,
                                        }}
                                    >
                                        {index + 1}
                                    </Avatar>
                                </ListItemAvatar>

                                <ListItemText
                                    primary={
                                        <Typography
                                            sx={{
                                                fontWeight: 600,
                                            }}
                                        >
                                            {item.title}
                                        </Typography>
                                    }
                                    secondary={
                                        <>
                                            <Typography
                                                variant="caption"
                                                color="text.secondary"
                                                sx={{
                                                    display: "block",
                                                }}
                                            >
                                                {item.category ?? "Content"}
                                            </Typography>

                                            <Typography
                                                variant="caption"
                                                color="text.secondary"
                                                sx={{
                                                    display: "block",
                                                }}
                                            >
                                                {(item.views ?? 0).toLocaleString()}{" "}
                                                Views
                                            </Typography>
                                        </>
                                    }
                                />

                                <Chip
                                    label={`${item.rating ?? 0} ★`}
                                    color="primary"
                                    size="small"
                                />
                            </ListItem>

                            <Box
                                sx={{
                                    ml: 7,
                                    mr: 1,
                                    mb: 2,
                                }}
                            >
                                <LinearProgress
                                    variant="determinate"
                                    value={item.completion ?? 0}
                                    sx={{
                                        height: 6,
                                        borderRadius: 999,
                                    }}
                                />

                                <Stack
                                    direction="row"
                                    sx={{
                                        justifyContent: "space-between",
                                        mt: 1,
                                    }}
                                >
                                    <Typography
                                        variant="caption"
                                        color="text.secondary"
                                    >
                                        Engagement
                                    </Typography>

                                    <Typography
                                        variant="caption"
                                        sx={{
                                            fontWeight: 700,
                                        }}
                                    >
                                        {item.completion ?? 0}%
                                    </Typography>
                                </Stack>
                            </Box>

                            {index !== items.length - 1 && (
                                <Divider />
                            )}
                        </Box>
                    ))}
                </List>
            </CardContent>
        </Card>
    );
};

TopContent.displayName = "TopContent";

export default memo(TopContent);