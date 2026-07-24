import { memo } from "react";

import {
    Box,
    Divider,
    useMediaQuery,
    useTheme,
} from "@mui/material";

import SidebarFooter from "./SidebarFooter";
import SidebarHeader from "./SidebarHeader";
import SidebarMenu from "./SidebarMenu";

export const SIDEBAR_WIDTH = 280;

const Sidebar = () => {
    const theme = useTheme();

    const isDesktop = useMediaQuery(
        theme.breakpoints.up("lg"),
    );

    return (
        <Box
            component="aside"
            role="navigation"
            aria-label="Primary Sidebar"
            sx={{
                width: SIDEBAR_WIDTH,
                minWidth: SIDEBAR_WIDTH,
                maxWidth: SIDEBAR_WIDTH,

                height: "100vh",

                display: isDesktop ? "flex" : "none",

                flexDirection: "column",

                flexShrink: 0,

                bgcolor: "background.paper",

                borderRight: 1,
                borderColor: "divider",

                position: "sticky",

                top: 0,

                overflow: "hidden",

                transition: theme.transitions.create(
                    ["width", "background-color"],
                    {
                        duration:
                            theme.transitions.duration.standard,
                    },
                ),

                boxShadow: 1,

                zIndex: theme.zIndex.appBar - 1,
            }}
        >
            <SidebarHeader />

            <Divider />

            <Box
                component="nav"
                aria-label="Sidebar Menu"
                sx={{
                    flex: 1,

                    overflowY: "auto",

                    overflowX: "hidden",

                    scrollBehavior: "smooth",

                    "&::-webkit-scrollbar": {
                        width: 6,
                    },

                    "&::-webkit-scrollbar-thumb": {
                        borderRadius: 999,

                        backgroundColor:
                            theme.palette.action.disabled,
                    },

                    "&::-webkit-scrollbar-thumb:hover": {
                        backgroundColor:
                            theme.palette.action.active,
                    },

                    "&::-webkit-scrollbar-track": {
                        backgroundColor: "transparent",
                    },
                }}
            >
                <SidebarMenu />
            </Box>

            <Divider />

            <SidebarFooter />
        </Box>
    );
};

Sidebar.displayName = "Sidebar";

export default memo(Sidebar);