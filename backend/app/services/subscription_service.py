from typing import Optional

from sqlalchemy.orm import Session

from app.repositories.subscription_repository import (
    SubscriptionRepository
)


class SubscriptionService:

    @staticmethod
    def get_subscriptions(
        db: Session,
        pagination,
        plan: Optional[str] = None,
        status: Optional[str] = None,
        sort_by: str = "amount",
        order: str = "desc"
    ):

        return SubscriptionRepository.get_subscriptions(
            db=db,
            pagination=pagination,
            plan=plan,
            status=status,
            sort_by=sort_by,
            order=order
        )

    @staticmethod
    def get_subscription_by_id(
        sub_id: int,
        db: Session
    ):

        return SubscriptionRepository.get_subscription_by_id(
            sub_id=sub_id,
            db=db
        )