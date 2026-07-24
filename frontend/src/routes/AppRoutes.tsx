import {
    lazy,
    memo,
    Suspense,
} from "react";

import {
    BrowserRouter,
    Navigate,
    Route,
    Routes,
} from "react-router-dom";

import LoadingScreen from "../components/Common/LoadingScreen";
import DashboardLayout from "../layouts/DashboardLayout";

import {
    ProtectedRoute,
} from "./";
import {
    protectedRoutes,
} from "./protectedRoutes";
import {
    publicRoutes,
} from "./publicRoutes";
import {
    ROUTE_PATHS,
} from "./routePaths";

const NotFoundPage = lazy(
    () => import("../pages/NotFound/NotFoundPage"),
);


const AppRoutes = () => {
    return (
        <BrowserRouter>
            <Suspense
                fallback={<LoadingScreen />}
            >
                <Routes>
                    <Route
                        path={ROUTE_PATHS.ROOT}
                        element={
                            <Navigate
                                to={
                                    ROUTE_PATHS
                                        .DASHBOARD
                                        .HOME
                                }
                                replace
                            />
                        }
                    />

                    {publicRoutes.map(
                        (route) => (
                            <Route
                                key={
                                    route.path
                                }
                                path={
                                    route.path
                                }
                                element={
                                    route.element
                                }
                            />
                        ),
                    )}

                    <Route
                        element={
                            <ProtectedRoute
                                isAuthenticated={
                                    true
                                }
                            />
                        }
                    >
                        <Route
                            element={
                                <DashboardLayout />
                            }
                        >
                            {protectedRoutes.map(
                                (
                                    route,
                                ) => (
                                    <Route
                                        key={
                                            route.path
                                        }
                                        path={
                                            route.path
                                        }
                                        element={
                                            route.element
                                        }
                                    />
                                ),
                            )}
                        </Route>
                    </Route>

                    <Route
                        path={
                            ROUTE_PATHS.NOT_FOUND
                        }
                        element={
                            <NotFoundPage />
                        }
                    />
                </Routes>
            </Suspense>
        </BrowserRouter>
    );
};

AppRoutes.displayName =
    "AppRoutes";

export default memo(AppRoutes);