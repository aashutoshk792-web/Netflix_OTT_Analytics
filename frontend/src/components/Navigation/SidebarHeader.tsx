import { memo } from "react";

import {
    Avatar,
    Box,
    Chip,
    Divider,
    Stack,
    Typography,
} from "@mui/material";

const SidebarHeader = () => {
    return (
        <Box
            component="header"
            sx={{
                borderBottom: 1,
                borderColor: "divider",
                bgcolor: "background.paper",
            }}
        >
            <Box
                sx={{
                    px: 3,
                    py: 3,
                }}
            >
                <Stack
                    direction="row"
                    spacing={2}
                    sx={{
                        alignItems: "center",
                    }}
            >
                    <Avatar
                        sx={{
                            width: 56,
                            height: 56,
                            bgcolor: "primary.main",
                            fontWeight: 700,
                            fontSize: 22,
                        }}
                    >
                        N
                    </Avatar>

                    <Box
                        sx={{
                            flex: 1,
                            overflow: "hidden",
                        }}
                    >
                        <Typography
                            variant="h6"
                            noWrap
                            sx={{
                                fontWeight: 700,
                            }}
                        >
                            Netflix Analytics
                        </Typography>

                        <Typography
                            variant="body2"
                            color="text.secondary"
                            noWrap
                        >
                            Enterprise Analytics Platform
                        </Typography>

                        <Stack
                            direction="row"
                            spacing={1}
                            sx={{
                                mt: 1,
                                alignItems: "center",
                            }}
                        >
                            <Chip
                                label="Production"
                                color="success"
                                size="small"
                            />

                            <Chip
                                label="v1.0"
                                variant="outlined"
                                size="small"
                            />
                        </Stack>
                    </Box>
                </Stack>
            </Box>

            <Divider />

            <Box
                sx={{
                    px: 3,
                    py: 2,
                }}
            >
                <Typography
                    variant="caption"
                    color="text.secondary"
                >
                    Workspace
                </Typography>

                <Typography
                    variant="body2"
                    sx={{
                        mt: 0.5,
                        fontWeight: 600,
                    }}
                >
                    Netflix OTT Analytics
                </Typography>
            </Box>
        </Box>
    );
};

SidebarHeader.displayName = "SidebarHeader";

export default memo(SidebarHeader);