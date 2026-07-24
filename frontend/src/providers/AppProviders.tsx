import { memo, type PropsWithChildren } from "react";

import QueryProvider from "./QueryProvider";
import StoreProvider from "./StoreProvider";
import ThemeProvider from "./ThemeProvider";

type AppProvidersProps = PropsWithChildren;

const AppProviders = ({
    children,
}: AppProvidersProps) => {
    return (
        <StoreProvider>
            <QueryProvider>
                <ThemeProvider>
                    {children}
                </ThemeProvider>
            </QueryProvider>
        </StoreProvider>
    );
};

AppProviders.displayName = "AppProviders";

export default memo(AppProviders);