import { memo } from "react";
import type { PropsWithChildren } from "react";

import {
    QueryClient,
    QueryClientProvider,
} from "@tanstack/react-query";

import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            retry: 2,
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

type QueryProviderProps = PropsWithChildren;

const QueryProvider = ({
    children,
}: QueryProviderProps) => {
    return (
        <QueryClientProvider client={queryClient}>
            {children}

            {import.meta.env.DEV && (
                <ReactQueryDevtools
                    initialIsOpen={false}
                    buttonPosition="bottom-right"
                />
            )}
        </QueryClientProvider>
    );
};

QueryProvider.displayName = "QueryProvider";

export default memo(QueryProvider);