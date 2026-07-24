import { memo } from "react";
import type { FC, PropsWithChildren } from "react";

import { CssBaseline, ThemeProvider } from "@mui/material";

import {
    QueryClient,
    QueryClientProvider,
} from "@tanstack/react-query";

import theme from "../theme";

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            retry: 1,
            staleTime: 1000 * 60 * 5,
            gcTime: 1000 * 60 * 30,
            refetchOnWindowFocus: false,
            refetchOnReconnect: true,
            refetchOnMount: true,
            networkMode: "online",
        },

        mutations: {
            retry: 1,
            networkMode: "online",
        },
    },
});

export type AppProvidersProps = PropsWithChildren;

const AppProviders: FC<AppProvidersProps> = ({
    children,
}) => {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />

            <QueryClientProvider client={queryClient}>
                {children}
            </QueryClientProvider>
        </ThemeProvider>
    );
};

export default memo(AppProviders);