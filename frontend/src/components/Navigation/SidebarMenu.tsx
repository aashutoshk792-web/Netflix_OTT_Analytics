import { memo } from "react";

import {
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
} from "@mui/material";

import {
    DashboardRounded,
    AnalyticsRounded,
    MovieRounded,
    PeopleRounded,
} from "@mui/icons-material";

import {
    NavLink,
    useLocation,
} from "react-router-dom";

interface NavigationItem {
    id: string;
    title: string;
    path: string;
    icon: React.ReactNode;
}

const navigationItems: NavigationItem[] = [
    {
        id: "dashboard",
        title: "Dashboard",
        path: "/dashboard",
        icon: <DashboardRounded />,
    },
    {
        id: "analytics",
        title: "Analytics",
        path: "/analytics",
        icon: <AnalyticsRounded />,
    },
    {
        id: "content",
        title: "Content",
        path: "/content",
        icon: <MovieRounded />,
    },
    {
        id: "users",
        title: "Users",
        path: "/users",
        icon: <PeopleRounded />,
    },
];

const SidebarMenu = () => {
    const location = useLocation();

    return (
        <List
            disablePadding
            sx={{
                display: "flex",
                flexDirection: "column",
                gap: 1,
            }}
        >
            {navigationItems.map((item) => {
                const selected =
                    location.pathname === item.path;

                return (
                    <ListItemButton
                        key={item.id}
                        component={NavLink}
                        to={item.path}
                        selected={selected}
                        sx={{
                            borderRadius: 2,
                            minHeight: 48,

                            "&.Mui-selected": {
                                bgcolor: "primary.main",
                                color: "primary.contrastText",
                            },

                            "&.Mui-selected:hover": {
                                bgcolor: "primary.dark",
                            },
                        }}
                    >
                        <ListItemIcon
                            sx={{
                                minWidth: 42,
                                color: "inherit",
                            }}
                        >
                            {item.icon}
                        </ListItemIcon>

                        <ListItemText
                            primary={
                               <span
                                   style={{
                                      fontWeight: 600,
                                }}
                        >
                                {item.title}
                        </span>

                        }
                    />

                    </ListItemButton>
                );
            })}
        </List>
    );
};

SidebarMenu.displayName = "SidebarMenu";

export default memo(SidebarMenu);