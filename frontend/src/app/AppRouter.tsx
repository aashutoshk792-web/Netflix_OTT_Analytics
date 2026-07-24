import { lazy, memo, Suspense } from "react";
import type { FC } from "react";

import { Routes, Route } from "react-router-dom";

import LoadingScreen from "./LoadingScreen";

const HomePage = lazy(
    async () => ({
        default: () => <div>Home Page</div>,
    }),
);

const AppRouter: FC = () => {
    return (
        <Suspense
            fallback={
                <LoadingScreen
                    message="Loading page..."
                />
            }
        >
            <Routes>
                <Route
                    path="/"
                    element={<HomePage />}
                />
            </Routes>
        </Suspense>
    );
};

export default memo(AppRouter);