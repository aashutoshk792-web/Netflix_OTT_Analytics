import { memo } from "react";

import RefreshIcon from "@mui/icons-material/Refresh";

import {
    Box,
    Button,
    Paper,
    Typography,
} from "@mui/material";

interface ErrorStateProps {
    title?: string;
    message?: string;
    buttonText?: string;
    onRetry?: () => void;
}

const ErrorState = ({
    title = "Something went wrong",
    message = "An unexpected error occurred. Please try again.",
    buttonText = "Try Again",
    onRetry,
}: ErrorStateProps) => {
    return (
        <Paper
            elevation={0}
            role="alert"
            sx={{
                p: 4,
                borderRadius: 3,
                border: "1px solid",
                borderColor: "divider",
            }}
        >
            <Box
                sx={{
                    minHeight: 260,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    gap: 2,
                }}
            >
                <Typography
                    variant="h5"
                    sx={{
                        fontWeight: 700,
                    }}
                >
                    {title}
                </Typography>

                <Typography
                    variant="body1"
                    color="text.secondary"
                    sx={{
                        maxWidth: 500,
                    }}
                >
                    {message}
                </Typography>

                {onRetry && (
                    <Button
                        variant="contained"
                        startIcon={<RefreshIcon />}
                        onClick={onRetry}
                        aria-label={buttonText}
                        sx={{
                            mt: 1,
                        }}
                    >
                        {buttonText}
                    </Button>
                )}
            </Box>
        </Paper>
    );
};

ErrorState.displayName = "ErrorState";

export default memo(ErrorState);