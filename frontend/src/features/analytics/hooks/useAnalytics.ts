import { useQuery } from "@tanstack/react-query";

import dashboardApi from "../../../services/api/dashboard.api";

import type {
    AnalyticsResponse,
} from "../types/analytics.types";

export const ANALYTICS_QUERY_KEY = [
    "analytics",
] as const;

export const useAnalytics = () => {
    return useQuery<AnalyticsResponse, Error>({
        queryKey: ANALYTICS_QUERY_KEY,

        queryFn: async () => {
            const [
                summary,
                revenueTrend,
                monthlySubscribers,
                genres,
                subscriptions,
                watchTimeHeatmap,
                userRetention,
            ] = await Promise.all([
                dashboardApi.getSummary(),
                dashboardApi.getRevenueTrend(),
                dashboardApi.getMonthlySubscribers(),
                dashboardApi.getGenres(),
                dashboardApi.getSubscriptions(),
                dashboardApi.getWatchTimeHeatmap(),
                dashboardApi.getUserRetention(),
            ]);

            return {
                summary,
                revenueTrend,
                monthlySubscribers,
                genres,
                subscriptions,
                watchTimeHeatmap,
                userRetention,
                countries: summary.countries,
                userEngagement: summary.user_engagement,
                topContent: summary.top_content,
            };
        },

        staleTime: 1000 * 60 * 5,

        gcTime: 1000 * 60 * 30,

        retry: 2,

        refetchOnWindowFocus: false,
    });
};

export default useAnalytics;