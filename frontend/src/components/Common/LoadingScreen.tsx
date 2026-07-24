import { memo } from "react";

import {
    Backdrop,
    Box,
    CircularProgress,
    Fade,
    Typography,
    useTheme,
} from "@mui/material";

export interface LoadingScreenProps {
    message?: string;

    fullscreen?: boolean;

    overlay?: boolean;
}

const LoadingScreen = ({
    message = "Loading...",
    fullscreen = false,
    overlay = false,
}: LoadingScreenProps) => {
    const theme = useTheme();

    const content = (
        <Fade
            in
            timeout={250}
        >
            <Box
                role="status"
                aria-live="polite"
                aria-busy="true"
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",

                    width: "100%",

                    minHeight: fullscreen
                        ? "100vh"
                        : 320,

                    gap: 3,

                    px: 3,
                }}
            >
                <CircularProgress
                    size={56}
                    thickness={4}
                />

                <Typography
                    variant="body1"
                    color="text.secondary"
                    sx={{
                        textAlign: "center",
                        maxWidth: 320,
                    }}
                >
                     {message}
                </Typography>
            </Box>
        </Fade>
    );

    if (overlay) {
        return (
            <Backdrop
                open
                sx={{
                    zIndex:
                        theme.zIndex.modal + 10,

                    bgcolor:
                        "rgba(0,0,0,0.45)",

                    backdropFilter:
                        "blur(4px)",
                }}
            >
                {content}
            </Backdrop>
        );
    }

    return content;
};

LoadingScreen.displayName =
    "LoadingScreen";

export default memo(
    LoadingScreen,
);