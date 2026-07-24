from typing import Optional

from fastapi import APIRouter
from fastapi import Depends
from fastapi import Query

from sqlalchemy.orm import Session

from app.database.database import get_db

from app.core.pagination import (
PaginationParams
)

from app.services.subscription_service import (
SubscriptionService
)

router = APIRouter(
prefix="/subscriptions",
tags=["Subscriptions"]
)

@router.get("/")
def get_subscriptions(
pagination: PaginationParams = Depends(),
plan: Optional[str] = Query(None),
status: Optional[str] = Query(None),
sort_by: str = Query("amount"),
order: str = Query("desc"),
db: Session = Depends(get_db)
):


 return SubscriptionService.get_subscriptions(
    db=db,
    pagination=pagination,
    plan=plan,
    status=status,
    sort_by=sort_by,
    order=order
)


@router.get("/{sub_id}")
def get_subscription(
sub_id: int,
db: Session = Depends(get_db)
):


 return SubscriptionService.get_subscription_by_id(
    sub_id=sub_id,
    db=db
)




