import { memo } from "react";

import {
    Box,
    Button,
    Paper,
    Stack,
    Typography,
} from "@mui/material";

import { Link as RouterLink } from "react-router-dom";

import { ROUTE_PATHS } from "../../routes/routePaths";

const NotFoundPage = () => {
    return (
        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                bgcolor: "background.default",
                p: 3,
            }}
        >
            <Paper
                elevation={6}
                sx={{
                    width: "100%",
                    maxWidth: 640,
                    p: 5,
                    borderRadius: 3,
                    textAlign: "center",
                }}
            >
                <Stack spacing={3}>
                    <Typography
                        variant="h1"
                        sx={{
                            fontWeight: 700,
                        }}
                    >
                        404
                    </Typography>

                    <Typography
                        variant="h4"
                        sx={{
                            fontWeight: 600,
                        }}
                    >
                        Page Not Found
                    </Typography>

                    <Typography color="text.secondary">
                        Sorry, the page you are trying to access doesn't exist
                        or has been moved.
                    </Typography>

                    <Button
                        component={RouterLink}
                        to={ROUTE_PATHS.DASHBOARD.HOME}
                        variant="contained"
                        size="large"
                    >
                        Go to Dashboard
                    </Button>
                </Stack>
            </Paper>
        </Box>
    );
};

NotFoundPage.displayName = "NotFoundPage";

export default memo(NotFoundPage);