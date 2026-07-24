from typing import Optional

from fastapi import APIRouter
from fastapi import Depends
from fastapi import Query

from sqlalchemy.orm import Session

from app.database.database import get_db
from app.core.pagination import PaginationParams
from app.services.content_service import ContentService

router = APIRouter(
    prefix="/content",
    tags=["Content"],
)


@router.get("/")
def get_content(
    pagination: PaginationParams = Depends(),
    search: Optional[str] = Query(None),
    genre: Optional[str] = Query(None),
    sort_by: str = Query("title"),
    order: str = Query("asc"),
    db: Session = Depends(get_db),
):
    return ContentService.get_all_content(
        db=db,
        pagination=pagination,
        search=search,
        genre=genre,
        sort_by=sort_by,
        order=order,
    )


@router.get("/search")
def search_content(
    q: str = Query(...),
    db: Session = Depends(get_db),
):
    return ContentService.search_content(
        db=db,
        query=q,
    )


@router.get("/{content_id}")
def get_content_by_id(
    content_id: int,
    db: Session = Depends(get_db),
):
    return ContentService.get_content_by_id(
        content_id=content_id,
        db=db,
    )


@router.get("/{content_id}/related")
def get_related_content(
    content_id: int,
    limit: int = Query(8, ge=1, le=20),
    db: Session = Depends(get_db),
):
    return ContentService.get_related_content(
        content_id=content_id,
        db=db,
        limit=limit,
    )