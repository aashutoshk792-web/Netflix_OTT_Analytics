import { memo } from "react";

import {
    Box,
    Chip,
    Divider,
    Link,
    Stack,
    Typography,
} from "@mui/material";

const SidebarFooter = () => {
    const currentYear = new Date().getFullYear();

    return (
        <Box
            component="footer"
            sx={{
                borderTop: 1,
                borderColor: "divider",
                bgcolor: "background.paper",
            }}
        >
            <Divider />

            <Box
                sx={{
                    px: 3,
                    py: 2.5,
                }}
            >
                <Typography
                    variant="subtitle2"
                    sx={{
                        fontWeight: 700,
                    }}
                >
                    Netflix OTT Analytics
                </Typography>

                <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{
                        display: "block",
                        mt: 0.5,
                    }}
                >
                    Enterprise Analytics Platform
                </Typography>

                <Stack
                    direction="row"
                    spacing={1}
                    sx={{
                        mt: 2,
                        mb: 2,
                    }}
                >
                    <Chip
                        label="Production"
                        color="success"
                        size="small"
                    />

                    <Chip
                        label="v1.0.0"
                        variant="outlined"
                        size="small"
                    />
                </Stack>

                <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{
                        display: "block",
                    }}
                >
                    © {currentYear} Netflix OTT Analytics
                </Typography>

                <Link
                    href="#"
                    underline="hover"
                    variant="caption"
                    sx={{
                        display: "inline-block",
                        mt: 1,
                    }}
                >
                    Privacy Policy
                </Link>
            </Box>
        </Box>
    );
};

SidebarFooter.displayName = "SidebarFooter";

export default memo(SidebarFooter);