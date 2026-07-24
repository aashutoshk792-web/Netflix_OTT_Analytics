import { memo } from "react";

import {
    Navigate,
    Outlet,
    useLocation,
} from "react-router-dom";

import { ROUTE_PATHS } from "../routes";

interface ProtectedRouteProps {
    isAuthenticated?: boolean;
    redirectTo?: string;
}

const ProtectedRoute = ({
    isAuthenticated = false,
    redirectTo = ROUTE_PATHS.AUTH.LOGIN,
}: ProtectedRouteProps) => {
    const location = useLocation();

    if (!isAuthenticated) {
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