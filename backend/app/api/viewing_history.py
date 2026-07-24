from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.schemas.viewing_history_schema import (
    ViewingHistoryCreate,
    ViewingHistoryUpdate,
)
from app.services.viewing_history_service import (
    ViewingHistoryService,
)

router = APIRouter(
    prefix="/watch-history",
    tags=["Watch History"],
)


@router.post("/")
def create_watch_history(
    history: ViewingHistoryCreate,
    db: Session = Depends(get_db),
):
    return ViewingHistoryService.create_watch_history(
        db=db,
        history_data=history.model_dump(),
    )


@router.get("/{user_id}")
def get_watch_history(
    user_id: int,
    db: Session = Depends(get_db),
):
    return ViewingHistoryService.get_watch_history(
        db=db,
        user_id=user_id,
    )


@router.put("/{user_id}/{content_id}")
def update_watch_progress(
    user_id: int,
    content_id: int,
    history: ViewingHistoryUpdate,
    db: Session = Depends(get_db),
):
    return ViewingHistoryService.update_watch_progress(
        db=db,
        user_id=user_id,
        content_id=content_id,
        update_data=history.model_dump(
            exclude_unset=True,
        ),
    )


@router.get("/continue/{user_id}")
def get_continue_watching(
    user_id: int,
    db: Session = Depends(get_db),
):
    return ViewingHistoryService.get_continue_watching(
        db=db,
        user_id=user_id,
    )