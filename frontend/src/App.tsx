import { memo } from "react";

import ErrorBoundary from "./components/Error/ErrorBoundary";
import AppRouter from "./routes/AppRoutes";
const App = () => {
    return (
        <ErrorBoundary>
            <AppRouter />
        </ErrorBoundary>
    );
};

App.displayName = "App";

export default memo(App);