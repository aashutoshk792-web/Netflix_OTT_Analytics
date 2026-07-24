import {
    AnalyticsRounded,
    DashboardRounded,
    MovieRounded,
    PeopleRounded,
    ReceiptLongRounded,
    RecommendRounded,
    SettingsRounded,
    ShowChartRounded,
} from "@mui/icons-material";

import type { ReactNode } from "react";

export interface NavigationItem {
    id: string;
    title: string;
    path: string;
    icon: ReactNode;

    description?: string;

    badge?: number;

    disabled?: boolean;

    hidden?: boolean;
}

export const navigationItems: NavigationItem[] = [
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

    {
        id: "subscriptions",
        title: "Subscriptions",
        path: "/subscriptions",
        icon: <ReceiptLongRounded />,
    },

    {
        id: "recommendations",
        title: "Recommendations",
        path: "/recommendations",
        icon: <RecommendRounded />,
    },

    {
        id: "reports",
        title: "Reports",
        path: "/reports",
        icon: <ShowChartRounded />,
    },

    {
        id: "settings",
        title: "Settings",
        path: "/settings",
        icon: <SettingsRounded />,
    },
];