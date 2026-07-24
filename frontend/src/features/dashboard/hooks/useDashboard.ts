import { useMemo } from "react";

import {
    keepPreviousData,
    useQuery,
} from "@tanstack/react-query";

import dashboardService from "../services/dashboardService";

import type {
    DashboardFilters,
    DashboardResponse,
} from "../types/dashboard.types";

export const DASHBOARD_QUERY_KEY = [
    "dashboard",
] as const;

export const REVENUE_TREND_QUERY_KEY = [
    "revenue-trend",
] as const;

export interface UseDashboardOptions {
    enabled?: boolean;
}

export const useDashboard = (
    filters?: DashboardFilters,
    options?: UseDashboardOptions,
) => {
    const queryKey = useMemo(
        () => [...DASHBOARD_QUERY_KEY, filters] as const,
        [filters],
    );

    return useQuery<DashboardResponse, Error>({
        queryKey,

        queryFn: () =>
            dashboardService.getDashboard(filters),

        enabled: options?.enabled ?? true,

        staleTime: 1000 * 60 * 5,

        gcTime: 1000 * 60 * 30,

        retry: 2,

        retryDelay: (attempt) =>
            Math.min(1000 * 2 ** attempt, 30000),

        placeholderData: keepPreviousData,

        refetchOnReconnect: true,

        refetchOnWindowFocus: false,

        refetchOnMount: false,
    });
};

export const useRevenueTrend = () => {
    return useQuery({
        queryKey: REVENUE_TREND_QUERY_KEY,

        queryFn: () =>
            dashboardService.getRevenueTrend(),

        staleTime: 1000 * 60 * 5,

        gcTime: 1000 * 60 * 30,

        retry: 2,

        refetchOnWindowFocus: false,
    });
};

export default useDashboard;