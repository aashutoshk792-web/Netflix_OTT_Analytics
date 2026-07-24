from datetime import datetime

from pydantic import BaseModel
from pydantic import ConfigDict


class AuditLogResponse(
    BaseModel
):

    id: int

    user_id: int | None

    action: str

    endpoint: str

    method: str

    timestamp: datetime

    model_config = ConfigDict(
        from_attributes=True
    )