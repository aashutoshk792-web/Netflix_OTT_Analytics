from typing import Optional

from sqlalchemy import asc
from sqlalchemy import desc
from sqlalchemy.orm import Session

from app.models.subscription_model import (
    Subscription
)


class SubscriptionRepository:

    @staticmethod
    def get_subscriptions(
        db: Session,
        pagination,
        plan: Optional[str] = None,
        status: Optional[str] = None,
        sort_by: str = "amount",
        order: str = "desc"
    ):

        query = db.query(
            Subscription
        )

        if plan:
            query = query.filter(
                Subscription.plan == plan
            )

        if status:
            query = query.filter(
                Subscription.status == status
            )

        allowed_sort_fields = {
            "amount": Subscription.amount,
            "plan": Subscription.plan,
            "status": Subscription.status
        }

        sort_column = (
            allowed_sort_fields.get(
                sort_by,
                Subscription.amount
            )
        )

        if order.lower() == "asc":
            query = query.order_by(
                asc(sort_column)
            )
        else:
            query = query.order_by(
                desc(sort_column)
            )

        total_records = query.count()

        subscriptions = (
            query
            .offset(pagination.offset)
            .limit(pagination.size)
            .all()
        )

        total_pages = (
            total_records
            + pagination.size
            - 1
        ) // pagination.size

        return {
            "items": subscriptions,
            "page": pagination.page,
            "size": pagination.size,
            "total_records": total_records,
            "total_pages": total_pages,
            "has_next":
                pagination.page < total_pages,
            "has_previous":
                pagination.page > 1
        }

    @staticmethod
    def get_subscription_by_id(
        sub_id: int,
        db: Session
    ):

        return (
            db.query(
                Subscription
            )
            .filter(
                Subscription.sub_id == sub_id
            )
            .first()
        )