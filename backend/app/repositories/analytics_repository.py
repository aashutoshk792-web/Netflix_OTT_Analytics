from sqlalchemy import func
from sqlalchemy.orm import Session

from app.models.user_model import User
from app.models.content_model import Content
from app.models.subscription_model import Subscription
from app.models.viewing_history_model import ViewingHistory


class AnalyticsRepository:

    @staticmethod
    def get_platform_kpis(db: Session):

        total_users = db.query(
            func.count(User.user_id)
        ).scalar()

        total_content = db.query(
            func.count(Content.content_id)
        ).scalar()

        total_subscriptions = db.query(
            func.count(Subscription.sub_id)
        ).scalar()

        total_watch_time = db.query(
            func.sum(ViewingHistory.watch_time)
        ).scalar()

        return {
            "total_users": total_users or 0,
            "total_content": total_content or 0,
            "total_subscriptions": total_subscriptions or 0,
            "total_watch_time": float(total_watch_time or 0),
        }