import { memo } from "react";

import {
    Box,
    Paper,
    Stack,
    Typography,
} from "@mui/material";

import { LoginForm } from "../../features/auth";

const LoginPage = () => {
    return (
        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                bgcolor: "background.default",
                p: 3,
            }}
        >
            <Paper
                elevation={6}
                sx={{
                    width: "100%",
                    maxWidth: 430,
                    p: 4,
                    borderRadius: 3,
                }}
            >
                <Stack spacing={4}>
                    <Box>
                        <Typography
                            variant="h4"
                            align="center"
                            sx={{
                                fontWeight: 700,
                            }}
                        >
                            Netflix OTT Analytics
                        </Typography>

                        <Typography
                            variant="body2"
                            color="text.secondary"
                            align="center"
                            sx={{ mt: 1 }}
                        >
                            Sign in to access your dashboard
                        </Typography>
                    </Box>

                    <LoginForm />
                </Stack>
            </Paper>
        </Box>
    );
};

LoginPage.displayName = "LoginPage";

export default memo(LoginPage);