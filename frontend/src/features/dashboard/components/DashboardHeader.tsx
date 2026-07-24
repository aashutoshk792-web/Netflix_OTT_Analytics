import { memo } from "react";

import {
    Box,
    Button,
    Chip,
    CircularProgress,
    Stack,
    Typography,
} from "@mui/material";

interface DashboardHeaderProps {
    title: string;
    subtitle?: string;
    onRefresh?: () => void;
    isRefreshing?: boolean;
}

const DashboardHeader = ({
    title,
    subtitle,
    onRefresh,
    isRefreshing = false,
}: DashboardHeaderProps) => {
    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: {
                    xs: "column",
                    md: "row",
                },
                justifyContent: "space-between",
                alignItems: {
                    xs: "flex-start",
                    md: "center",
                },
                gap: 2,
            }}
        >
            <Stack spacing={1}>
                <Typography
                variant="h4"
                sx={{
                    fontWeight: 700,
                }}
        >
            {title}
            </Typography>

            {subtitle && (
                <Typography
                variant="body1"
                color="text.secondary"
        >
            {subtitle}
            </Typography>
            )}

             <Chip
                label="Live Analytics"
                color="success"
                size="small"
                sx={{
                    width: "fit-content",
                }}
        />
            </Stack>

            <Button
                variant="contained"
                onClick={onRefresh}
                disabled={isRefreshing}
            >
                {isRefreshing ? (
                    <CircularProgress
                        size={20}
                        color="inherit"
                    />
                ) : (
                    "Refresh"
                )}
            </Button>
        </Box>
    );
};

export default memo(DashboardHeader);