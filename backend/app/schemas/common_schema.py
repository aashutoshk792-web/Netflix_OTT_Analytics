from typing import Generic
from typing import TypeVar

from pydantic import BaseModel
from pydantic import ConfigDict

T = TypeVar("T")


class PaginatedResponse(
    BaseModel,
    Generic[T]
):

    items: list[T]

    page: int

    size: int

    total_records: int

    total_pages: int

    has_next: bool

    has_previous: bool

    model_config = ConfigDict(
        arbitrary_types_allowed=True
    )