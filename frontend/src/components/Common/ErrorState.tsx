import { memo } from "react";

import ErrorOutlineRoundedIcon from "@mui/icons-material/ErrorOutlineRounded";

import {
    
    Button,
    Paper,
    Stack,
    Typography,
} from "@mui/material";

export interface ErrorStateProps {
    title?: string;

    message?: string;

    retryLabel?: string;

    onRetry?: () => void;

    secondaryActionLabel?: string;

    onSecondaryAction?: () => void;
}

const ErrorState = ({
    title = "Something went wrong",
    message = "An unexpected error occurred while loading this page.",
    retryLabel = "Try Again",
    onRetry,
    secondaryActionLabel,
    onSecondaryAction,
}: ErrorStateProps) => {
    return (
        <Paper
            elevation={0}
            role="alert"
            aria-live="assertive"
            sx={{
                p: {
                    xs: 4,
                    md: 6,
                },

                borderRadius: 3,

                border: 1,

                borderColor: "divider",

                textAlign: "center",
            }}
        >
            <Stack
                spacing={3}
                sx={{
                    alignItems: "center",
                }}
            >
                <ErrorOutlineRoundedIcon
                    color="error"
                    sx={{
                        fontSize: 64,
                    }}
                />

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
                        maxWidth: 520,
                    }}
                >
                    {message}
                </Typography>

                <Stack
                    direction={{
                        xs: "column",
                        sm: "row",
                    }}
                    spacing={2}
                >
                    {onRetry && (
                        <Button
                            variant="contained"
                            color="error"
                            onClick={onRetry}
                        >
                            {retryLabel}
                        </Button>
                    )}

                    {secondaryActionLabel &&
                        onSecondaryAction && (
                            <Button
                                variant="outlined"
                                onClick={
                                    onSecondaryAction
                                }
                            >
                                {secondaryActionLabel}
                            </Button>
                        )}
                </Stack>
            </Stack>
        </Paper>
    );
};

ErrorState.displayName = "ErrorState";

export default memo(ErrorState);