import {
    lazy,
    type ReactElement,
} from "react";

import { ROUTE_PATHS } from "./routePaths";

const DashboardPage = lazy(
    () => import("../features/dashboard/DashboardPage"),
);

const AnalyticsPage = lazy(
    () => import("../features/analytics/pages/AnalyticsPage"),
);

const UsersPage = lazy(
    () => import("../features/users/pages/UsersPage"),
);

const ContentPage = lazy(
    () => import("../features/content/pages/ContentPage"),
);

const ContentDetailsPage = lazy(
    () => import("../features/content/pages/ContentDetailsPage"),
);

const WatchPage = lazy(
    () => import("../features/content/pages/WatchPage"),
);

export interface ProtectedRouteConfig {
    path: string;
    element: ReactElement;
    title: string;
    requiresAuth: true;
    roles?: readonly string[];
    showInSidebar?: boolean;
}

export const protectedRoutes: ReadonlyArray<ProtectedRouteConfig> = [
    {
        path: ROUTE_PATHS.DASHBOARD.HOME,
        element: <DashboardPage />,
        title: "Dashboard",
        requiresAuth: true,
        roles: ["USER", "ADMIN"],
        showInSidebar: true,
    },
    {
        path: ROUTE_PATHS.CONTENT.HOME,
        element: <ContentPage />,
        title: "Content",
        requiresAuth: true,
        roles: ["USER", "ADMIN"],
        showInSidebar: true,
    },
    {
        path: ROUTE_PATHS.CONTENT.DETAILS,
        element: <ContentDetailsPage />,
        title: "Content Details",
        requiresAuth: true,
        roles: ["USER", "ADMIN"],
        showInSidebar: false,
    },
    {
        path: ROUTE_PATHS.CONTENT.WATCH,
        element: <WatchPage />,
        title: "Watch",
        requiresAuth: true,
        roles: ["USER", "ADMIN"],
        showInSidebar: false,
    },
    {
        path: ROUTE_PATHS.ANALYTICS.HOME,
        element: <AnalyticsPage />,
        title: "Analytics",
        requiresAuth: true,
        roles: ["ADMIN"],
        showInSidebar: true,
    },
    {
        path: ROUTE_PATHS.USERS.HOME,
        element: <UsersPage />,
        title: "Users",
        requiresAuth: true,
        roles: ["ADMIN"],
        showInSidebar: true,
    },
    {
        path: ROUTE_PATHS.SUBSCRIPTIONS.HOME,
        element: <DashboardPage />,
        title: "Subscriptions",
        requiresAuth: true,
        roles: ["ADMIN"],
        showInSidebar: true,
    },
    {
        path: ROUTE_PATHS.REPORTS.HOME,
        element: <DashboardPage />,
        title: "Reports",
        requiresAuth: true,
        roles: ["ADMIN"],
        showInSidebar: true,
    },
    {
        path: ROUTE_PATHS.SETTINGS.HOME,
        element: <DashboardPage />,
        title: "Settings",
        requiresAuth: true,
        roles: ["USER", "ADMIN"],
        showInSidebar: true,
    },
    {
        path: ROUTE_PATHS.PROFILE.HOME,
        element: <DashboardPage />,
        title: "Profile",
        requiresAuth: true,
        roles: ["USER", "ADMIN"],
        showInSidebar: false,
    },
];