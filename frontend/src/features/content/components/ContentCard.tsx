import { memo } from "react";
import { useNavigate } from "react-router-dom";

import {
    Box,
    Card,
    CardActionArea,
    CardContent,
    CardMedia,
    Chip,
    Rating,
    Typography,
} from "@mui/material";

import type { Content } from "../types/content.types";

interface ContentCardProps {
    content: Content;
    onClick?: (content: Content) => void;
}

const FALLBACK_IMAGE =
    "https://placehold.co/400x600?text=No+Image";

const ContentCard = ({
    content,
    onClick,
}: ContentCardProps) => {
    const navigate = useNavigate();
    return (
        <Card
            elevation={3}
            sx={{
                height: "100%",
                borderRadius: 2,
                overflow: "hidden",
                transition:
                    "transform 0.25s ease, box-shadow 0.25s ease",
                "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: 8,
                },
            }}
        >
            <CardActionArea
                sx={{ height: "100%" }}
                onClick={() => {
                    onClick?.(content);
                    navigate(`/content/${content.id}`);
                }}
                aria-label={`Open ${content.title}`}
            >
                <CardMedia
                    component="img"
                    height="220"
                    image={content.thumbnailUrl}
                    alt={content.title}
                    onError={(event) => {
                        event.currentTarget.src =
                            FALLBACK_IMAGE;
                    }}
                />

                <CardContent
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 1,
                        height: "100%",
                    }}
                >
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                        }}
                    >
                        <Chip
                            label={content.type}
                            color="primary"
                            size="small"
                        />

                        <Typography
                            variant="caption"
                            color="text.secondary"
                        >
                            {content.releaseYear}
                        </Typography>
                    </Box>

                    <Typography
                        variant="h6"
                        component="h3"
                        noWrap
                    >
                        {content.title}
                    </Typography>

                    <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                            display: "-webkit-box",
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                            minHeight: 40,
                        }}
                    >
                        {content.description}
                    </Typography>

                    <Box sx={{ mt: "auto" }}>
                        <Rating
                            value={content.rating}
                            precision={0.5}
                            readOnly
                        />

                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                mt: 1,
                            }}
                        >
                            <Typography variant="caption">
                                {content.genre}
                            </Typography>

                            <Typography
                                variant="caption"
                                color="text.secondary"
                            >
                                {content.duration} min
                            </Typography>
                        </Box>
                    </Box>
                </CardContent>
            </CardActionArea>
        </Card>
    );
};

ContentCard.displayName = "ContentCard";

export default memo(ContentCard);