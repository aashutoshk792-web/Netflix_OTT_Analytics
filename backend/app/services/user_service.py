from typing import Optional

from sqlalchemy.orm import Session

from app.repositories.user_repository import UserRepository


class UserService:

    repository = UserRepository()

    @staticmethod
    def get_users(
        db: Session,
        pagination,
        search: Optional[str] = None,
        country: Optional[str] = None,
        role: Optional[str] = None,
        is_active: Optional[bool] = None,
        sort_by: str = "created_at",
        order: str = "desc",
    ):

        return UserService.repository.get_users(
            db=db,
            pagination=pagination,
            search=search,
            country=country,
            role=role,
            is_active=is_active,
            sort_by=sort_by,
            order=order,
        )

    @staticmethod
    def get_user_by_id(
        user_id: int,
        db: Session,
    ):

        return UserService.repository.get_user_by_id(
            db=db,
            user_id=user_id,
        )

    @staticmethod
    def update_user(
        user_id: int,
        update_data,
        db: Session,
    ):

        return UserService.repository.update_user(
            db=db,
            user_id=user_id,
            update_data=update_data.model_dump(
                exclude_unset=True,
            ),
        )

    @staticmethod
    def delete_user(
        user_id: int,
        db: Session,
    ):

        return UserService.repository.delete_user(
            db=db,
            user_id=user_id,
        )

    @staticmethod
    def create_user(
        db: Session,
        user_data: dict,
    ):

        return UserService.repository.create_user(
            db=db,
            user_data=user_data,
        )