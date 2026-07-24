from typing import List

from fastapi import APIRouter
from fastapi import Depends
from fastapi import Query

from sqlalchemy.orm import Session

from app.database.database import get_db

from app.services.audit_log_service import (
    AuditLogService
)

router = APIRouter(
    prefix="/audit-logs",
    tags=["Audit Logs"]
)


@router.get(
    "/",
    summary="Get Audit Logs"
)
def get_audit_logs(
    limit: int = Query(
        100,
        ge=1,
        le=1000,
        description="Maximum records to return"
    ),
    db: Session = Depends(get_db)
):

    return AuditLogService.get_logs(
        db=db,
        limit=limit
    )