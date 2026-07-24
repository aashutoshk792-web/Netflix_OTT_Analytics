import { memo } from "react";
import type { FC, ReactNode } from "react";

import {
    Backdrop,
    Box,
    CircularProgress,
    Fade,
    Typography,
} from "@mui/material";

export interface LoadingScreenProps {
    message?: string;
    fullScreen?: boolean;
    overlay?: boolean;
    size?: number;
    minHeight?: string | number;
    children?: ReactNode;
}

const LoadingScreen: FC<LoadingScreenProps> = ({
    message = "Loading...",
    fullScreen = true,
    overlay = false,
    size = 48,
    minHeight = "100vh",
    children,
}) => {
    const content = (
        <Box
            role="status"
            aria-live="polite"
            aria-busy="true"
            sx={{
                width: "100%",
                minHeight: fullScreen ? minHeight : "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                px: 3,
            }}
        >
            <Fade
                in
                timeout={300}
            >
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 2,
                    }}
                >
                    {children}

                    <CircularProgress
                        color="primary"
                        size={size}
                        thickness={4}
                    />

                    <Typography
                        variant="body1"
                        color="text.secondary"
                        align="center"
                    >
                        {message}
                    </Typography>
                </Box>
            </Fade>
        </Box>
    );

    if (overlay) {
        return (
            <Backdrop
                open
                sx={{
                    zIndex: (theme) => theme.zIndex.modal + 1,
                }}
            >
                {content}
            </Backdrop>
        );
    }

    return content;
};

export default memo(LoadingScreen);