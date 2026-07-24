import axiosInstance from "./axios";

export interface DashboardSummary {
    kpis: {
        total_users: number;
        total_content: number;
        total_subscriptions: number;
        total_watch_time: number;
    };

    revenue: {
        total_revenue: number;
        active_subscriptions: number;
        avg_revenue_per_user: number;
    };

    top_content: {
        title: string;
        watch_time: number;
    }[];

    countries: {
        country: string;
        total_users: number;
    }[];

    user_engagement: {
        user_id: number;
        user_name: string;
        total_watch_time: number;
    }[];
}

export interface DashboardAnalytics {
    dailyActiveUsers: number[];
    watchTimeTrend: number[];
    revenueTrend: number[];
    topCategories: {
        name: string;
        value: number;
    }[];
}

export interface RevenueTrend {
    month: string;
    revenue: number;
}

export interface MonthlySubscribers {
    month: string;
    subscribers: number;
}

export interface UserRetention {
    new_users: number;
    returning_users: number;
    retention_rate: number;
}

export interface GenreAnalytics {
    genre: string;
    content_count: number;
}

export interface SubscriptionAnalytics {
    plan: string;
    users: number;
}

export interface CountryAnalytics {
    country: string;
    total_users: number;
}

export interface WatchTimeHeatmap {
    day: string;
    hour: string;
    watch_time: number;
}

export interface RecentActivity {
    id: number;
    title: string;
    type: string;
    createdAt: string;
}

export const dashboardApi = {
    async getSummary(): Promise<DashboardSummary> {
        const { data } =
            await axiosInstance.get<DashboardSummary>(
                "/analytics/dashboard-summary",
            );

        return data;
    },

    async getUserRetention(): Promise<UserRetention> {
    const { data } =
        await axiosInstance.get<UserRetention>(
            "/analytics/user-retention",
        );

    return data;
},

    async getAnalytics(): Promise<DashboardAnalytics> {
        const { data } =
            await axiosInstance.get<DashboardAnalytics>(
                "/analytics/dashboard-summary",
            );

        return data;
    },

    async getRecentActivity(): Promise<RecentActivity[]> {
        const { data } =
            await axiosInstance.get<RecentActivity[]>(
                "/analytics/top-content",
            );

        return data;
    },

    async getRevenueTrend(): Promise<RevenueTrend[]> {
        const { data } =
            await axiosInstance.get<RevenueTrend[]>(
                "/analytics/revenue-trend",
            );

        return data;
    },

    async getMonthlySubscribers(): Promise<MonthlySubscribers[]> {
        const { data } =
            await axiosInstance.get<MonthlySubscribers[]>(
                "/analytics/monthly-subscribers",
            );

        return data;
    },

    async getGenres(): Promise<GenreAnalytics[]> {
        const { data } =
            await axiosInstance.get<GenreAnalytics[]>(
                "/analytics/genres",
            );

        return data;
    },

    async getSubscriptions(): Promise<SubscriptionAnalytics[]> {
        const { data } =
            await axiosInstance.get<SubscriptionAnalytics[]>(
                "/analytics/subscriptions",
            );

        return data;
    },

    async getCountries(): Promise<CountryAnalytics[]> {
        const { data } =
            await axiosInstance.get<CountryAnalytics[]>(
                "/analytics/countries",
            );

        return data;
    },

    async getWatchTimeHeatmap(): Promise<WatchTimeHeatmap[]> {
        const { data } =
            await axiosInstance.get<WatchTimeHeatmap[]>(
                "/analytics/watch-time-heatmap",
            );

        return data;
    },
};

export default dashboardApi;

