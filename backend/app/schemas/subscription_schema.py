from enum import Enum

from pydantic import BaseModel
from pydantic import ConfigDict
from pydantic import Field

class SubscriptionStatus(
str,
Enum
):
 ACTIVE = "Active"
INACTIVE = "Inactive"
CANCELLED = "Cancelled"

class SubscriptionBase(
BaseModel
):


 user_id: int = Field(
    ...,
    gt=0
)

plan: str = Field(
    ...,
    min_length=2,
    max_length=100
)

amount: float = Field(
    ...,
    gt=0
)

status: SubscriptionStatus


class SubscriptionCreate(
SubscriptionBase
):
 pass

class SubscriptionUpdate(
BaseModel
):


 plan: str | None = None

amount: float | None = None

status: SubscriptionStatus | None = None


class SubscriptionResponse(
SubscriptionBase
):


 sub_id: int

model_config = ConfigDict(
    from_attributes=True
)

