from datetime import datetime

from pydantic import BaseModel
from pydantic import ConfigDict
from pydantic import Field


class ViewingHistoryBase(BaseModel):

    content_id: int = Field(
        ...,
        gt=0
    )

    watch_time: float = Field(
        ...,
        ge=0
    )

    watch_percentage: float = Field(
        ...,
        ge=0,
        le=100
    )

    completed: bool = False

    device: str | None = None

    rating: float | None = Field(
        default=None,
        ge=0,
        le=5
    )


class ViewingHistoryCreate(
    ViewingHistoryBase
):
    pass


class ViewingHistoryUpdate(
    BaseModel
):

    watch_time: float | None = Field(
        default=None,
        ge=0
    )

    watch_percentage: float | None = Field(
        default=None,
        ge=0,
        le=100
    )

    completed: bool | None = None

    rating: float | None = Field(
        default=None,
        ge=0,
        le=5
    )


class ViewingHistoryResponse(
    ViewingHistoryBase
):

    history_id: int

    user_id: int

    created_at: datetime

    updated_at: datetime

    model_config = ConfigDict(
        from_attributes=True
    )