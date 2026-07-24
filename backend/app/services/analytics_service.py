from sqlalchemy import func
from sqlalchemy.orm import Session

from app.models.user_model import User
from app.models.content_model import Content
from app.models.subscription_model import Subscription
from app.models.viewing_history_model import ViewingHistory
from app.core.redis import redis_manager
from app.core.logger import logger


class AnalyticsService:

    # ==================================
    # PLATFORM KPI ANALYTICS
    # ==================================
    
    @staticmethod
    def get_platform_kpis(db: Session):

        cache_key = "analytics:kpis"

        cached_data = redis_manager.get(cache_key)

        if cached_data:
            logger.info("KPI Analytics Returned From Redis")
            return cached_data

        total_users = db.query(func.count(User.user_id)).scalar()

        total_content = db.query(func.count(Content.content_id)).scalar()

        total_subscriptions = db.query(
            func.count(Subscription.sub_id)
        ).scalar()

        total_watch_time = db.query(
            func.sum(ViewingHistory.watch_time)
        ).scalar()

        result = {
            "total_users": total_users or 0,
            "total_content": total_content or 0,
            "total_subscriptions": total_subscriptions or 0,
            "total_watch_time": float(total_watch_time or 0)
        }

        redis_manager.set(
           key=cache_key,
           value=result,
           ttl=300
        )
        

        logger.info("KPI Analytics Stored In Redis")

        return result
    

    # ==================================
    # GENRE ANALYTICS
    # ==================================

    @staticmethod
    def get_genre_analytics(db: Session):

        genres = (
            db.query(
                Content.genre,
                func.count(Content.content_id).label(
                    "content_count"
                )
            )
            .group_by(Content.genre)
            .order_by(
                func.count(Content.content_id).desc()
            )
            .all()
        )

        return [
            {
                "genre": row.genre,
                "content_count": row.content_count
            }
            for row in genres
        ]

    # ==================================
    # SUBSCRIPTION ANALYTICS
    # ==================================

    @staticmethod
    def get_subscription_analytics(db: Session):

        plans = (
            db.query(
                Subscription.plan,
                func.count(
                    Subscription.sub_id
                ).label("users")
            )
            .group_by(
                Subscription.plan
            )
            .order_by(
                func.count(
                    Subscription.sub_id
                ).desc()
            )
            .all()
        )

        return [
            {
                "plan": row.plan,
                "users": row.users
            }
            for row in plans
        ]

    # ==================================
    # USER GROWTH ANALYTICS
    # ==================================

    @staticmethod
    def get_user_growth_analytics(db: Session):

        growth_data = (
            db.query(
                User.signup_date.label(
                    "signup_date"
                ),
                func.count(
                    User.user_id
                ).label(
                    "total_users"
                )
            )
            .group_by(
                User.signup_date
            )
            .order_by(
                User.signup_date.asc()
            )
            .all()
        )

        return [
            {
                "signup_date": str(
                    row.signup_date
                ),
                "total_users": row.total_users
            }
            for row in growth_data
        ]

    # ==================================
    # COUNTRY ANALYTICS
    # ==================================

    @staticmethod
    def get_country_analytics(db: Session):

        country_data = (
            db.query(
                User.country.label(
                    "country"
                ),
                func.count(
                    User.user_id
                ).label(
                    "total_users"
                )
            )
            .filter(
                User.country.isnot(None)
            )
            .group_by(
                User.country
            )
            .order_by(
                func.count(
                    User.user_id
                ).desc()
            )
            .all()
        )

        return [
            {
                "country": row.country,
                "total_users": row.total_users
            }
            for row in country_data
        ]

    # ==================================
    # REVENUE ANALYTICS
    # ==================================

    @staticmethod
    def get_revenue_analytics(db: Session):

        total_revenue = (
            db.query(
                func.sum(
                    Subscription.amount
                )
            )
            .scalar()
        )

        active_subscriptions = (
            db.query(
                func.count(
                    Subscription.sub_id
                )
            )
            .filter(
                Subscription.status == "Active"
            )
            .scalar()
        )

        total_users = (
            db.query(
                func.count(
                    User.user_id
                )
            )
            .scalar()
        )

        avg_revenue_per_user = 0

        if total_users and total_users > 0:
            avg_revenue_per_user = (
                float(total_revenue or 0)
                / total_users
            )

        return {
            "total_revenue": float(
                total_revenue or 0
            ),
            "active_subscriptions":
                active_subscriptions or 0,
            "avg_revenue_per_user":
                round(
                    avg_revenue_per_user,
                    2
                )
        }

    # ==================================
    # TOP CONTENT ANALYTICS
    # ==================================

    @staticmethod
    def get_top_content_analytics(db: Session):

        content_data = (
            db.query(
                Content.title,
                func.sum(
                    ViewingHistory.watch_time
                ).label(
                    "total_watch_time"
                )
            )
            .join(
                ViewingHistory,
                Content.content_id ==
                ViewingHistory.content_id
            )
            .group_by(
                Content.title
            )
            .order_by(
                func.sum(
                    ViewingHistory.watch_time
                ).desc()
            )
            .limit(10)
            .all()
        )

        return [
            {
                "title": row.title,
                "watch_time": float(
                    row.total_watch_time or 0
                )
            }
            for row in content_data
        ]
        # ==================================
    # USER ENGAGEMENT ANALYTICS
    # ==================================

    @staticmethod
    def get_user_engagement_analytics(db: Session):

        engagement_data = (
            db.query(
                User.user_id,
                User.name,
                func.sum(
                    ViewingHistory.watch_time
                ).label("total_watch_time")
            )
            .join(
                ViewingHistory,
                User.user_id == ViewingHistory.user_id
            )
            .group_by(
                User.user_id,
                User.name
            )
            .order_by(
                func.sum(
                    ViewingHistory.watch_time
                ).desc()
            )
            .limit(20)
            .all()
        )

        return [
            {
                "user_id": row.user_id,
                "user_name": row.name,
                "total_watch_time": float(
                    row.total_watch_time or 0
                )
            }
            for row in engagement_data
        ]


    # ==================================
    # DASHBOARD SUMMARY
    # ==================================

    @staticmethod
    def get_dashboard_summary(db: Session):

        return {
            "kpis":
                AnalyticsService.get_platform_kpis(db),

            "revenue":
                AnalyticsService.get_revenue_analytics(db),

            "top_content":
                AnalyticsService.get_top_content_analytics(db),

            "countries":
                AnalyticsService.get_country_analytics(db),

            "user_engagement":
                AnalyticsService.get_user_engagement_analytics(db)
        }
    # ==================================
    # REVENUE TREND
    # ==================================

    @staticmethod
    def get_revenue_trend(db: Session):

        revenue_data = (
            db.query(
                func.year(Subscription.start_date).label("year"),
                func.month(Subscription.start_date).label("month_number"),
                func.date_format(
                    Subscription.start_date,
                    "%b",
                ).label("month"),
                func.sum(
                    Subscription.amount
                ).label("revenue"),
            )
            .group_by(
                func.year(Subscription.start_date),
                func.month(Subscription.start_date),
                func.date_format(
                    Subscription.start_date,
                    "%b",
                ),
            )
            .order_by(
                func.year(Subscription.start_date),
                func.month(Subscription.start_date),
            )
            .all()
        )

        return [
            {
                "month": row.month,
                "revenue": float(row.revenue or 0),
            }
            for row in revenue_data
        ]
    

    # ==================================
    # MONTHLY SUBSCRIBERS
    # ==================================

    @staticmethod
    def get_monthly_subscribers(db: Session):

        subscribers = (
            db.query(
                func.year(User.signup_date).label("year"),
                func.month(User.signup_date).label("month_number"),
                func.date_format(
                    User.signup_date,
                    "%b",
                ).label("month"),
                func.count(User.user_id).label(
                    "subscribers",
                ),
            )
            .group_by(
                func.year(User.signup_date),
                func.month(User.signup_date),
                func.date_format(
                    User.signup_date,
                    "%b",
                ),
            )
            .order_by(
                func.year(User.signup_date),
                func.month(User.signup_date),
            )
            .all()
        )

        return [
            {
                "month": row.month,
                "subscribers": row.subscribers,
            }
            for row in subscribers
        ]
    
    # ==================================
    # USER RETENTION ANALYTICS
    # ==================================

    @staticmethod
    def get_user_retention(db: Session):

        total_users = db.query(
            func.count(User.user_id)
        ).scalar() or 0

        returning_users = (
            db.query(
                func.count(
                    func.distinct(
                        ViewingHistory.user_id
                    )
                )
            )
            .scalar()
            or 0
        )

        new_users = max(
            total_users - returning_users,
            0,
        )

        retention_rate = 0.0

        if total_users > 0:
            retention_rate = round(
                (returning_users / total_users) * 100,
                2,
            )

        return {
            "new_users": new_users,
            "returning_users": returning_users,
            "retention_rate": retention_rate,
        }
    
    # ==================================
    # WATCH TIME HEATMAP
    # ==================================

    @staticmethod
    def get_watch_time_heatmap(db: Session):

        heatmap_data = (
            db.query(
                func.dayname(
                    ViewingHistory.created_at
                ).label("day"),

                func.hour(
                    ViewingHistory.created_at
                ).label("hour"),

                func.sum(
                    ViewingHistory.watch_time
                ).label("watch_time"),
            )
            .group_by(
                func.dayname(
                    ViewingHistory.created_at
                ),
                func.hour(
                    ViewingHistory.created_at
                ),
            )
            .order_by(
                func.dayname(
                    ViewingHistory.created_at
                ),
                func.hour(
                    ViewingHistory.created_at
                ),
            )
            .all()
        )

        return [
            {
                "day": row.day,
                "hour": f"{int(row.hour):02d}:00",
                "watch_time": float(
                    row.watch_time or 0
                ),
            }
            for row in heatmap_data
        ]