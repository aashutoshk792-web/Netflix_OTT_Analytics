import { memo, useState } from "react";

import MenuIcon from "@mui/icons-material/Menu";
import NotificationsNoneRoundedIcon from "@mui/icons-material/NotificationsNoneRounded";

import {
    AppBar,
    Avatar,
    Badge,
    Box,
    Container,
    CssBaseline,
    Drawer,
    IconButton,
    Stack,
    Toolbar,
    Tooltip,
    Typography,
    useMediaQuery,
    useTheme,
} from "@mui/material";

import { Outlet } from "react-router-dom";

import Sidebar, {
    SIDEBAR_WIDTH,
} from "../components/Navigation/Sidebar";

const DashboardLayout = () => {
    const theme = useTheme();

    const isDesktop = useMediaQuery(
        theme.breakpoints.up("lg"),
    );

    const [
        mobileOpen,
        setMobileOpen,
    ] = useState(false);

    const handleDrawerToggle = () => {
        setMobileOpen((previous) => !previous);
    };

    return (
        <>
            <CssBaseline />

            <Box
                sx={{
                    display: "flex",
                    minHeight: "100vh",
                    bgcolor: "background.default",
                }}
            >
                {isDesktop ? (
                    <Sidebar />
                ) : (
                    <Drawer
                        open={mobileOpen}
                        onClose={handleDrawerToggle}
                        variant="temporary"
                        ModalProps={{
                            keepMounted: true,
                        }}
                        sx={{
                            "& .MuiDrawer-paper": {
                                width: SIDEBAR_WIDTH,
                            },
                        }}
                    >
                        <Sidebar />
                    </Drawer>
                )}

                <Box
                    component="main"
                    sx={{
                        flexGrow: 1,
                        display: "flex",
                        flexDirection: "column",
                        minWidth: 0,
                    }}
                >
                    <AppBar
                        position="sticky"
                        elevation={0}
                        color="inherit"
                        sx={{
                            borderBottom: 1,
                            borderColor: "divider",
                            bgcolor: "background.paper",
                            backdropFilter: "blur(12px)",
                        }}
                    >
                        <Toolbar>
                            {!isDesktop && (
                                <IconButton
                                    edge="start"
                                    onClick={handleDrawerToggle}
                                    aria-label="Open Navigation"
                                    sx={{
                                        mr: 2,
                                    }}
                                >
                                    <MenuIcon />
                                </IconButton>
                            )}

                            <Typography
                                variant="h6"
                                sx={{
                                    flexGrow: 1,
                                    fontWeight: 700,
                                }}
                            >
                                Netflix OTT Analytics
                            </Typography>

                            <Stack
                                direction="row"
                                spacing={1}
                                sx={{
                                    alignItems: "center",
                                }}
                            >
                                <Tooltip title="Notifications">
                                    <IconButton>
                                        <Badge
                                            badgeContent={3}
                                            color="error"
                                        >
                                            <NotificationsNoneRoundedIcon />
                                        </Badge>
                                    </IconButton>
                                </Tooltip>

                                <Tooltip title="Profile">
                                    <IconButton>
                                        <Avatar
                                            sx={{
                                                width: 36,
                                                height: 36,
                                            }}
                                        >
                                            A
                                        </Avatar>
                                    </IconButton>
                                </Tooltip>
                            </Stack>
                        </Toolbar>
                    </AppBar>

                    <Container
                        component="section"
                        maxWidth="xl"
                        sx={{
                            py: 4,
                            flexGrow: 1,
                        }}
                    >
                        <Outlet />
                    </Container>
                </Box>
            </Box>
        </>
    );
};

DashboardLayout.displayName = "DashboardLayout";

export default memo(DashboardLayout);