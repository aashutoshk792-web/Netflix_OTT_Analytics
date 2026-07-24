import { memo } from "react";

import {
    Box,
    Grid,
    Typography,
} from "@mui/material";

import ContentCard from "./ContentCard";
import type { Content } from "../types/content.types";

interface ContentGridProps {
    contents: Content[];
    onContentClick?: (content: Content) => void;
    emptyMessage?: string;
}

const ContentGrid = ({
    contents,
    onContentClick,
    emptyMessage = "No content found.",
}: ContentGridProps) => {
    if (contents.length === 0) {
        return (
            <Box
                sx={{
                    py: 8,
                    textAlign: "center",
                }}
            >
                <Typography
                    variant="h5"
                    gutterBottom
                >
                    {emptyMessage}
                </Typography>

                <Typography
                    variant="body2"
                    color="text.secondary"
                >
                    Try changing your search or filters.
                </Typography>
            </Box>
        );
    }

    return (
        <Grid
            container
            spacing={3}
            sx={{
                alignItems: "stretch",
            }}
        >
            {contents.map((content) => (
                <Grid
                    key={content.id}
                    size={{
                        xs: 12,
                        sm: 6,
                        md: 4,
                        lg: 3,
                    }}
                    sx={{
                        display: "flex",
                    }}
                >
                    <ContentCard
                        content={content}
                        onClick={onContentClick}
                    />
                </Grid>
            ))}
        </Grid>
    );
};

ContentGrid.displayName = "ContentGrid";

export default memo(ContentGrid);