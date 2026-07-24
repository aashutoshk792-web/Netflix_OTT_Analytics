import { memo } from "react";

import {
    Box,
    CircularProgress,
    Container,
    Paper,
} from "@mui/material";

import { Outlet } from "react-router-dom";

interface AuthLayoutProps {
    loading?: boolean;
}

const AuthLayout = ({
    loading = false,
}: AuthLayoutProps) => {
    return (
        <Box
            component="main"
            sx={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                px: {
                    xs: 2,
                    sm: 3,
                },
                py: 4,
                bgcolor: "background.default",
            }}
        >
            <Container
                maxWidth="sm"
                disableGutters
            >
                <Paper
                    elevation={0}
                    role="main"
                    aria-label="Authentication"
                    sx={{
                        position: "relative",
                        p: {
                            xs: 3,
                            sm: 5,
                        },
                        borderRadius: 4,
                        border: "1px solid",
                        borderColor: "divider",
                        overflow: "hidden",
                        transition: "box-shadow .2s ease",

                        "&:hover": {
                            boxShadow: 2,
                        },
                    }}
                >
                    {loading && (
                        <Box
                            sx={{
                                position: "absolute",
                                inset: 0,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                bgcolor: "rgba(255,255,255,0.60)",
                                zIndex: 10,
                            }}
                        >
                            <CircularProgress />
                        </Box>
                    )}

                    <Outlet />
                </Paper>
            </Container>
        </Box>
    );
};

export default memo(AuthLayout);