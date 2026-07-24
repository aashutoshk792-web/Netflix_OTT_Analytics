from typing import Optional

from sqlalchemy import asc
from sqlalchemy import desc
from sqlalchemy.orm import Session

from app.models.user_model import User
from app.repositories.base_repository import BaseRepository
from app.core.security import hash_password

class UserRepository(
    BaseRepository[User]
):

    def __init__(self):
        super().__init__(User)

    def get_users(
        self,
        db: Session,
        pagination,
        search: Optional[str] = None,
        country: Optional[str] = None,
        role: Optional[str] = None,
        is_active: Optional[bool] = None,
        sort_by: str = "created_at",
        order: str = "desc"
    ):

        query = db.query(User)

        if search:
            query = query.filter(
                User.name.ilike(
                    f"%{search}%"
                )
            )

        if country:
            query = query.filter(
                User.country == country
            )

        if role:
            query = query.filter(
                User.role == role
            )

        if is_active is not None:
            query = query.filter(
                User.is_active == is_active
            )

        allowed_sort_fields = {
            "name": User.name,
            "country": User.country,
            "signup_date": User.signup_date,
            "created_at": User.created_at
        }

        sort_column = allowed_sort_fields.get(
            sort_by,
            User.created_at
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

        users = (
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
            "items": users,
            "page": pagination.page,
            "size": pagination.size,
            "total_records": total_records,
            "total_pages": total_pages,
            "has_next":
                pagination.page < total_pages,
            "has_previous":
                pagination.page > 1
        }

    def get_user_by_email(
        self,
        db: Session,
        email: str
    ):

        return (
            db.query(User)
            .filter(
                User.email == email
            )
            .first()
        )

    def get_user_by_id(
        self,
        db: Session,
        user_id: int
    ):

        return (
            db.query(User)
            .filter(
                User.user_id == user_id
            )
            .first()
        )

    def count_active_users(
        self,
        db: Session
    ):

        return (
            db.query(User)
            .filter(
                User.is_active == True
            )
            .count()
        )
        
        def count_active_users(
        self,
        db: Session
    ):

            return (
            db.query(User)
            .filter(
                User.is_active == True
            )
            .count()
        )

    def update_user(
        self,
        db: Session,
        user_id: int,
        update_data: dict
    ):

        user = (
            db.query(User)
            .filter(
                User.user_id == user_id
            )
            .first()
        )

        if not user:
            return None

        for key, value in update_data.items():
            setattr(user, key, value)

        db.commit()
        db.refresh(user)

        return user
    
    def delete_user(
    self,
    db: Session,
    user_id: int
):

        user = (
        db.query(User)
        .filter(
            User.user_id == user_id
        )
        .first()
    )

        if not user:
            return False

        db.delete(user)
        db.commit()

        return True
    
    def create_user(
        self,
        db: Session,
        user_data: dict
    ):

        password = user_data.pop("password")

        user_data["hashed_password"] = hash_password(password)
        user = User(**user_data)

        db.add(user)
        db.commit()
        db.refresh(user)

        return user