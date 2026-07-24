import { memo } from "react";

import {
    Backdrop,
    Box,
    CircularProgress,
    Typography,
} from "@mui/material";

interface LoadingScreenProps {
    message?: string;
    fullScreen?: boolean;
}

const LoadingScreen = ({
    message = "Loading...",
    fullScreen = true,
}: LoadingScreenProps) => {
    const content = (
        <Box
            sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 2,
                textAlign: "center",
            }}
        >
            <CircularProgress
                size={48}
                thickness={4}
            />

            <Typography
                variant="body1"
                color={
                    fullScreen
                        ? "common.white"
                        : "text.secondary"
                }
            >
                {message}
            </Typography>
        </Box>
    );

    if (fullScreen) {
        return (
            <Backdrop
                open
                sx={{
                    zIndex: (theme) =>
                        theme.zIndex.drawer + 1,
                }}
            >
                {content}
            </Backdrop>
        );
    }

    return (
        <Box
            sx={{
                minHeight: 300,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
            }}
        >
            {content}
        </Box>
    );
};

LoadingScreen.displayName = "LoadingScreen";

export default memo(LoadingScreen);