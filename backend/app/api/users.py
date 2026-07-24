from typing import Optional

from fastapi import APIRouter
from fastapi import Depends
from fastapi import Query

from sqlalchemy.orm import Session

from app.database.database import get_db

from fastapi import HTTPException

from app.core.pagination import (
    PaginationParams
)

from app.services.user_service import (
    UserService
)

from app.schemas.user_schema import (
    UserCreate,
    UserResponse,
    UserUpdate,
)

router = APIRouter(
    prefix="/users",
    tags=["Users"]
)


@router.get(
    "/"
)
def get_users(
    pagination: PaginationParams = Depends(),
    search: Optional[str] = Query(None),
    country: Optional[str] = Query(None),
    role: Optional[str] = Query(None),
    is_active: Optional[bool] = Query(None),
    sort_by: str = Query("created_at"),
    order: str = Query("desc"),
    db: Session = Depends(get_db)
):

    return UserService.get_users(
        db=db,
        pagination=pagination,
        search=search,
        country=country,
        role=role,
        is_active=is_active,
        sort_by=sort_by,
        order=order
    )


@router.get(
    "/{user_id}",
    response_model=UserResponse
)
def get_user(
    user_id: int,
    db: Session = Depends(get_db)
):

    return UserService.get_user_by_id(
        user_id=user_id,
        db=db
    )

@router.delete("/{user_id}")
def delete_user(
    user_id: int,
    db: Session = Depends(get_db)
):

    success = UserService.delete_user(
        user_id=user_id,
        db=db
    )

    if not success:
        return {
            "message": "User not found"
        }

    return {
        "message": "User deleted successfully"
    }

@router.put(
    "/{user_id}",
    response_model=UserResponse
)
def update_user(
    user_id: int,
    user: UserUpdate,
    db: Session = Depends(get_db)
):

    updated_user = UserService.update_user(
        user_id=user_id,
        update_data=user,
        db=db
    )

    if not updated_user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    return updated_user


@router.post(
    "/",
    response_model=UserResponse
)
def create_user(
    user: UserCreate,
    db: Session = Depends(get_db)
):

    return UserService.create_user(
        db=db,
        user_data=user.model_dump()
    )