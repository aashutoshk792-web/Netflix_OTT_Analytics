import { memo } from "react";
import type { FC, ReactNode } from "react";

import {
    Alert,
    Box,
    Button,
    Paper,
    Stack,
    Typography,
} from "@mui/material";

import {
    ErrorBoundary as ReactErrorBoundary,
    type FallbackProps,
} from "react-error-boundary";

export interface ErrorBoundaryProps {
    children: ReactNode;
}

const ErrorFallback: FC<FallbackProps> = ({
    error,
    resetErrorBoundary,
}) => {
    const message =
        error instanceof Error
            ? error.message
            : "An unexpected application error occurred.";

    return (
        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                px: 3,
            }}
        >
            <Paper
                elevation={6}
                sx={{
                    width: "100%",
                    maxWidth: 560,
                    p: 4,
                    borderRadius: 3,
                }}
            >
                <Stack spacing={3}>
                    <Typography
                        component="h1"
                        variant="h5"
                        sx={{
                            fontWeight: 700,
                        }}
                    >
                        Something went wrong
                    </Typography>

                    <Alert severity="error">
                        An unexpected application error has occurred.
                    </Alert>

                    <Typography
                        variant="body2"
                        color="text.secondary"
                    >
                        {message}
                    </Typography>

                    <Button
                        variant="contained"
                        onClick={resetErrorBoundary}
                    >
                        Try Again
                    </Button>
                </Stack>
            </Paper>
        </Box>
    );
};

const ErrorBoundary: FC<ErrorBoundaryProps> = ({
    children,
}) => {
    return (
        <ReactErrorBoundary
            FallbackComponent={ErrorFallback}
            onError={(error, info) => {
                console.error("Application Error:", error);
                console.error(
                    "Component Stack:",
                    info.componentStack,
                );
            }}
            onReset={() => {
                window.location.reload();
            }}
        >
            {children}
        </ReactErrorBoundary>
    );
};

export default memo(ErrorBoundary);