export interface RevenueTrendPoint {
    month: string;
    revenue: number;
}

export interface MonthlySubscribersPoint {
    month: string;
    subscribers: number;
}

export interface GenreAnalytics {
    genre: string;
    content_count: number;
}

export interface SubscriptionAnalytics {
    plan: string;
    users: number;
}

export interface WatchTimeHeatmap {
    day: string;
    hour: string;
    watch_time: number;
}

export interface DashboardKpis {
    total_users: number;
    total_content: number;
    total_subscriptions: number;
    total_watch_time: number;
}

export interface RevenueSummary {
    total_revenue: number;
    active_subscriptions: number;
    avg_revenue_per_user: number;
}

export interface CountryAnalytics {
    country: string;
    total_users: number;
}

export interface UserEngagement {
    user_id: number;
    user_name: string;
    total_watch_time: number;
}

export interface TopContent {
    title: string;
    watch_time: number;
}

export interface UserRetention {
    new_users: number;
    returning_users: number;
    retention_rate: number;
}

export interface DashboardSummaryResponse {
    kpis: DashboardKpis;

    revenue: RevenueSummary;

    countries: CountryAnalytics[];

    user_engagement: UserEngagement[];

    top_content: TopContent[];
}

export interface AnalyticsResponse {
    summary: DashboardSummaryResponse;

    revenueTrend: RevenueTrendPoint[];

    monthlySubscribers: MonthlySubscribersPoint[];

    genres: GenreAnalytics[];

    subscriptions: SubscriptionAnalytics[];

    watchTimeHeatmap: WatchTimeHeatmap[];

    userRetention: UserRetention;

    countries: CountryAnalytics[];

    userEngagement: UserEngagement[];

    topContent: TopContent[];
}