from sqlalchemy.orm import Session

from app.repositories.viewing_history_repository import (
    ViewingHistoryRepository,
)


class ViewingHistoryService:

    @staticmethod
    def create_watch_history(
        db: Session,
        history_data: dict,
    ):
        repository = ViewingHistoryRepository()

        return repository.create_watch_history(
            db=db,
            history_data=history_data,
        )

    @staticmethod
    def update_watch_progress(
        db: Session,
        user_id: int,
        content_id: int,
        update_data: dict,
    ):
        repository = ViewingHistoryRepository()

        return repository.update_watch_progress(
            db=db,
            user_id=user_id,
            content_id=content_id,
            update_data=update_data,
        )

    @staticmethod
    def get_watch_history(
        db: Session,
        user_id: int,
    ):
        repository = ViewingHistoryRepository()

        return repository.get_watch_history(
            db=db,
            user_id=user_id,
        )

    @staticmethod
    def get_continue_watching(
        db: Session,
        user_id: int,
        limit: int = 10,
    ):
        repository = ViewingHistoryRepository()

        return repository.get_continue_watching(
            db=db,
            user_id=user_id,
            limit=limit,
        )