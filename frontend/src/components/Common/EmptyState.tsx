import { memo } from "react";

import {
    Box,
    Button,
    Paper,
    Stack,
    Typography,
} from "@mui/material";

import type { ReactNode } from "react";

export interface EmptyStateProps {
    title: string;

    description: string;

    icon?: ReactNode;

    actionLabel?: string;

    onAction?: () => void;

    secondaryActionLabel?: string;

    onSecondaryAction?: () => void;
}

const EmptyState = ({
    title,
    description,
    icon,
    actionLabel,
    onAction,
    secondaryActionLabel,
    onSecondaryAction,
}: EmptyStateProps) => {
    return (
        <Paper
            elevation={0}
            role="status"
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
                {icon && (
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            fontSize: 56,
                        }}
                    >
                        {icon}
                    </Box>
                )}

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
                    {description}
                </Typography>

                <Stack
                    direction={{
                        xs: "column",
                        sm: "row",
                    }}
                    spacing={2}
                >
                    {actionLabel && onAction && (
                        <Button
                            variant="contained"
                            onClick={onAction}
                        >
                            {actionLabel}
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

EmptyState.displayName = "EmptyState";

export default memo(EmptyState);