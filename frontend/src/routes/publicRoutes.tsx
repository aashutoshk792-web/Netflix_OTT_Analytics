import type { ReactElement } from "react";

import LoginPage from "../pages/Login/LoginPage";

import { ROUTE_PATHS } from "./routePaths";

export interface PublicRouteConfig {
    path: string;
    element: ReactElement;
    title: string;
    description?: string;
    isPublic: true;
    showInNavigation?: boolean;
}

export const publicRoutes: ReadonlyArray<PublicRouteConfig> = [
    {
        path: ROUTE_PATHS.AUTH.LOGIN,
        element: <LoginPage />,
        title: "Login",
        description: "User Authentication",
        isPublic: true,
        showInNavigation: false,
    },
];