from sqlalchemy.orm import Session

from app.models.viewing_history_model import ViewingHistory
from app.repositories.base_repository import BaseRepository


class ViewingHistoryRepository(
    BaseRepository[ViewingHistory]
):

    def __init__(self):
        super().__init__(ViewingHistory)

    def create_watch_history(
        self,
        db: Session,
        history_data: dict,
    ):
        history = ViewingHistory(
            **history_data
        )

        db.add(history)
        db.commit()
        db.refresh(history)

        return history

    def get_watch_history(
        self,
        db: Session,
        user_id: int,
    ):
        return (
            db.query(ViewingHistory)
            .filter(
                ViewingHistory.user_id == user_id
            )
            .order_by(
                ViewingHistory.updated_at.desc()
            )
            .all()
        )

    def update_watch_progress(
        self,
        db: Session,
        user_id: int,
        content_id: int,
        update_data: dict,
    ):
        history = (
            db.query(ViewingHistory)
            .filter(
                ViewingHistory.user_id == user_id,
                ViewingHistory.content_id == content_id,
            )
            .first()
        )

        if history is None:
            return None

        for key, value in update_data.items():
            setattr(history, key, value)

        db.commit()
        db.refresh(history)

        return history

    def get_continue_watching(
        self,
        db: Session,
        user_id: int,
        limit: int = 10,
    ):
        return (
            db.query(ViewingHistory)
            .filter(
                ViewingHistory.user_id == user_id,
                ViewingHistory.completed.is_(False),
            )
            .order_by(
                ViewingHistory.updated_at.desc()
            )
            .limit(limit)
            .all()
        )