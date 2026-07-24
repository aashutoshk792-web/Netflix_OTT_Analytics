import { memo } from "react";

import {
    Navigate,
    Outlet,
    useLocation,
} from "react-router-dom";

import { ROUTE_PATHS } from "./routePaths";

interface ProtectedRouteProps {
    isAuthenticated?: boolean;
    redirectTo?: string;
    allowGuest?: boolean;
}

const ProtectedRoute = ({
    isAuthenticated = false,
    redirectTo = ROUTE_PATHS.AUTH.LOGIN,
    allowGuest = false,
}: ProtectedRouteProps) => {
    const location = useLocation();

    if (!isAuthenticated && !allowGuest) {
        return (
            <Navigate
                to={redirectTo}
                replace
                state={{
                    from: location,
                }}
            />
        );
    }

    return <Outlet />;
};

ProtectedRoute.displayName = "ProtectedRoute";

export default memo(ProtectedRoute);