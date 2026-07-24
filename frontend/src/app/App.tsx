import { memo } from "react";
import type { FC } from "react";

import ErrorBoundary from "./ErrorBoundary";
import AppProviders from "./AppProviders";
import AppRouter from "./AppRouter";

const App: FC = () => {
    return (
        <ErrorBoundary>
            <AppProviders>
                <AppRouter />
            </AppProviders>
        </ErrorBoundary>
    );
};

export default memo(App);