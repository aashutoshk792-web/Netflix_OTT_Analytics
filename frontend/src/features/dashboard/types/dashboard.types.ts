export interface KPIResponse {
    total_users: number;
    total_content: number;
    total_subscriptions: number;
    total_watch_time: number;
}

export interface RevenueResponse {
    total_revenue: number;
    active_subscriptions: number;
    avg_revenue_per_user: number;
}

export interface TopContent {
    title: string;
    watch_time: number;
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

export interface DashboardFilters {
    startDate?: string;
    endDate?: string;
    region?: string;
    subscriptionType?: string;
}

export interface DashboardResponse {
    kpis: KPIResponse;
    revenue: RevenueResponse;
    top_content: TopContent[];
    countries: CountryAnalytics[];
    user_engagement: UserEngagement[];
}