from typing import List

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.services.analytics_service import AnalyticsService

from app.schemas.watch_time_heatmap_schema import (
    WatchTimeHeatmapResponse,
)

from app.schemas.analytics_schema import (
    KPIResponse,
    GenreAnalyticsResponse,
    SubscriptionAnalyticsResponse,
    UserGrowthResponse,
    CountryAnalyticsResponse,
    RevenueAnalyticsResponse,
    RevenueTrendResponse,
    MonthlySubscribersResponse,
    TopContentResponse,
    UserEngagementResponse,
    UserRetentionResponse,
)

router = APIRouter(
    prefix="/analytics",
    tags=["Analytics"],
)


@router.get(
    "/kpis",
    response_model=KPIResponse,
)
def platform_kpis(
    db: Session = Depends(get_db),
):
    return AnalyticsService.get_platform_kpis(db)


@router.get(
    "/genres",
    response_model=List[GenreAnalyticsResponse],
)
def genre_analytics(
    db: Session = Depends(get_db),
):
    return AnalyticsService.get_genre_analytics(db)


@router.get(
    "/subscriptions",
    response_model=List[SubscriptionAnalyticsResponse],
)
def subscription_analytics(
    db: Session = Depends(get_db),
):
    return AnalyticsService.get_subscription_analytics(db)


@router.get(
    "/user-growth",
    response_model=List[UserGrowthResponse],
)
def user_growth_analytics(
    db: Session = Depends(get_db),
):
    return AnalyticsService.get_user_growth_analytics(db)


@router.get(
    "/countries",
    response_model=List[CountryAnalyticsResponse],
)
def country_analytics(
    db: Session = Depends(get_db),
):
    return AnalyticsService.get_country_analytics(db)


@router.get(
    "/revenue",
    response_model=RevenueAnalyticsResponse,
)
def revenue_analytics(
    db: Session = Depends(get_db),
):
    return AnalyticsService.get_revenue_analytics(db)


@router.get(
    "/top-content",
    response_model=List[TopContentResponse],
)
def top_content_analytics(
    db: Session = Depends(get_db),
):
    return AnalyticsService.get_top_content_analytics(db)


@router.get(
    "/user-engagement",
    response_model=List[UserEngagementResponse],
)
def user_engagement_analytics(
    db: Session = Depends(get_db),
):
    return AnalyticsService.get_user_engagement_analytics(db)


@router.get(
    "/dashboard-summary",
)
def dashboard_summary(
    db: Session = Depends(get_db),
):
    return AnalyticsService.get_dashboard_summary(db)


@router.get(
    "/revenue-trend",
    response_model=list[RevenueTrendResponse],
)
def revenue_trend(
    db: Session = Depends(get_db),
):
    return AnalyticsService.get_revenue_trend(db)


@router.get(
    "/monthly-subscribers",
    response_model=list[MonthlySubscribersResponse],
)
def monthly_subscribers(
    db: Session = Depends(get_db),
):
    return AnalyticsService.get_monthly_subscribers(db)


@router.get(
    "/watch-time-heatmap",
    response_model=list[WatchTimeHeatmapResponse],
)
def watch_time_heatmap(
    db: Session = Depends(get_db),
):
    return AnalyticsService.get_watch_time_heatmap(db)


@router.get(
    "/user-retention",
    response_model=UserRetentionResponse,
)
def user_retention(
    db: Session = Depends(get_db),
):
    return AnalyticsService.get_user_retention(db)