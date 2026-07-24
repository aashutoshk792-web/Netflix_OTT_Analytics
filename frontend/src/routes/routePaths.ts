export const ROUTE_PATHS = {
    ROOT: "/",

    AUTH: {
        LOGIN: "/login",
    },

    DASHBOARD: {
        HOME: "/dashboard",
    },

    ANALYTICS: {
        HOME: "/analytics",
    },

    CONTENT: {
        HOME: "/content",
        DETAILS: "/content/:id",
        WATCH: "/watch/:id",
    },

    USERS: {
        HOME: "/users",
    },

    SUBSCRIPTIONS: {
        HOME: "/subscriptions",
    },

    REPORTS: {
        HOME: "/reports",
    },

    SETTINGS: {
        HOME: "/settings",
    },

    PROFILE: {
        HOME: "/profile",
    },

    NOT_FOUND: "*",
} as const;

export const DEFAULT_ROUTE =
    ROUTE_PATHS.DASHBOARD.HOME;

export const PUBLIC_ROUTES = [
    ROUTE_PATHS.AUTH.LOGIN,
] as const;

export const PROTECTED_ROUTES = [
    ROUTE_PATHS.DASHBOARD.HOME,
    ROUTE_PATHS.ANALYTICS.HOME,
    ROUTE_PATHS.USERS.HOME,
    ROUTE_PATHS.CONTENT.HOME,
    ROUTE_PATHS.CONTENT.DETAILS,
    ROUTE_PATHS.CONTENT.WATCH,
    ROUTE_PATHS.SUBSCRIPTIONS.HOME,
    ROUTE_PATHS.REPORTS.HOME,
    ROUTE_PATHS.SETTINGS.HOME,
    ROUTE_PATHS.PROFILE.HOME,
] as const;