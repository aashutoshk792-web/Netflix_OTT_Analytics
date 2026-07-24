from typing import Optional

from sqlalchemy import asc
from sqlalchemy import desc
from sqlalchemy.orm import Session

from app.models.content_model import Content
from app.repositories.base_repository import BaseRepository


class ContentRepository(
    BaseRepository[Content]
):

    def __init__(self):
        super().__init__(Content)

    def get_contents(
        self,
        db: Session,
        pagination,
        search: Optional[str] = None,
        genre: Optional[str] = None,
        sort_by: str = "title",
        order: str = "asc",
    ):

        query = db.query(Content)

        if search:
            query = query.filter(
                Content.title.ilike(
                    f"%{search}%"
                )
            )

        if genre:
            query = query.filter(
                Content.genre == genre
            )

        allowed_sort_fields = {
            "title": Content.title,
            "genre": Content.genre,
            "duration": Content.duration,
        }

        sort_column = allowed_sort_fields.get(
            sort_by,
            Content.title,
        )

        if order.lower() == "asc":
            query = query.order_by(
                asc(sort_column)
            )
        else:
            query = query.order_by(
                desc(sort_column)
            )

        total_records = query.count()

        contents = (
            query
            .offset(pagination.offset)
            .limit(pagination.size)
            .all()
        )

        total_pages = (
            total_records
            + pagination.size
            - 1
        ) // pagination.size

        return {
            "items": contents,
            "page": pagination.page,
            "size": pagination.size,
            "total_records": total_records,
            "total_pages": total_pages,
            "has_next": pagination.page < total_pages,
            "has_previous": pagination.page > 1,
        }

    def search_contents(
        self,
        db: Session,
        query: str,
    ):
        return (
            db.query(Content)
            .filter(
                Content.title.ilike(
                    f"%{query}%"
                )
            )
            .order_by(
                asc(Content.title)
            )
            .all()
        )

    def get_content_by_id(
        self,
        db: Session,
        content_id: int,
    ):
        return (
            db.query(Content)
            .filter(
                Content.content_id == content_id
            )
            .first()
        )

    def get_related_contents(
        self,
        db: Session,
        content_id: int,
        limit: int = 8,
    ):
        current_content = (
            db.query(Content)
            .filter(
                Content.content_id == content_id
            )
            .first()
        )

        if current_content is None:
            return []

        return (
            db.query(Content)
            .filter(
                Content.genre == current_content.genre,
                Content.content_id != content_id,
            )
            .order_by(
                desc(Content.release_date)
            )
            .limit(limit)
            .all()
        )