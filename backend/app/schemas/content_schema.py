from pydantic import BaseModel
from pydantic import ConfigDict
from pydantic import Field

class ContentBase(
BaseModel
):


 title: str = Field(
    ...,
    min_length=1,
    max_length=255
)

genre: str = Field(
    ...,
    min_length=2,
    max_length=100
)

duration: int = Field(
    ...,
    gt=0
)


class ContentCreate(
ContentBase
):
 pass

class ContentUpdate(
BaseModel
):


 title: str | None = None

genre: str | None = None

duration: int | None = None


class ContentResponse(
ContentBase
):


 content_id: int

model_config = ConfigDict(
    from_attributes=True
)

