from typing import Any
from typing import Generic
from typing import Optional
from typing import TypeVar

from pydantic import BaseModel
from pydantic import Field


T = TypeVar("T")


class MetaData(
    BaseModel
):

    page: Optional[int] = None

    size: Optional[int] = None

    total_records: Optional[int] = None

    total_pages: Optional[int] = None

    has_next: Optional[bool] = None

    has_previous: Optional[bool] = None


class APIResponse(
    BaseModel,
    Generic[T]
):

    success: bool = Field(
        ...,
        description="Request Status"
    )

    message: str = Field(
        ...,
        description="Response Message"
    )

    data: Optional[T] = Field(
        default=None,
        description="Response Payload"
    )

    metadata: Optional[MetaData] = Field(
        default=None,
        description="Pagination Metadata"
    )

    timestamp: Optional[str] = Field(
        default=None,
        description="Response Timestamp"
    )