from pydantic import BaseModel


class KPIResponse(BaseModel):
    total_users: int
    total_content: int
    total_subscriptions: int
    total_watch_time: float


class GenreAnalyticsResponse(BaseModel):
    genre: str
    content_count: int


class SubscriptionAnalyticsResponse(BaseModel):
    plan: str
    users: int


class UserGrowthResponse(BaseModel):
    signup_date: str
    total_users: int


class CountryAnalyticsResponse(BaseModel):
    country: str
    total_users: int


class RevenueAnalyticsResponse(BaseModel):
    total_revenue: float
    active_subscriptions: int
    avg_revenue_per_user: float


class RevenueTrendResponse(BaseModel):
    month: str
    revenue: float


class MonthlySubscribersResponse(BaseModel):
    month: str
    subscribers: int


class TopContentResponse(BaseModel):
    title: str
    watch_time: float


class UserEngagementResponse(BaseModel):
    user_id: int
    user_name: str
    total_watch_time: float

class UserRetentionResponse(BaseModel):
    new_users: int
    returning_users: int
    retention_rate: float   