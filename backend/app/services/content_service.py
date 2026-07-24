from typing import Optional

from sqlalchemy.orm import Session

from app.repositories.content_repository import ContentRepository


class ContentService:

    @staticmethod
    def get_all_content(
        db: Session,
        pagination,
        search: Optional[str] = None,
        genre: Optional[str] = None,
        sort_by: str = "title",
        order: str = "asc",
    ):
        repository = ContentRepository()

        return repository.get_contents(
            db=db,
            pagination=pagination,
            search=search,
            genre=genre,
            sort_by=sort_by,
            order=order,
        )

    @staticmethod
    def search_content(
        db: Session,
        query: str,
    ):
        repository = ContentRepository()

        return repository.search_contents(
            db=db,
            query=query,
        )

    @staticmethod
    def get_content_by_id(
        content_id: int,
        db: Session,
    ):
        repository = ContentRepository()

        return repository.get_content_by_id(
            db=db,
            content_id=content_id,
        )

    @staticmethod
    def get_related_content(
        content_id: int,
        db: Session,
        limit: int = 8,
    ):
        repository = ContentRepository()

        return repository.get_related_contents(
            db=db,
            content_id=content_id,
            limit=limit,
        )