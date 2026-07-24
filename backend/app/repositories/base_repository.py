from typing import Generic
from typing import Type
from typing import TypeVar
from typing import Optional

from sqlalchemy.orm import Session


ModelType = TypeVar("ModelType")


class BaseRepository(
    Generic[ModelType]
):

    def __init__(
        self,
        model: Type[ModelType]
    ):
        self.model = model

    def get_by_id(
        self,
        db: Session,
        record_id: int,
        id_field: str = "id"
    ):

        return (
            db.query(self.model)
            .filter(
                getattr(
                    self.model,
                    id_field
                ) == record_id
            )
            .first()
        )

    def get_all(
        self,
        db: Session
    ):

        return (
            db.query(self.model)
            .all()
        )

    def create(
        self,
        db: Session,
        obj
    ):

        db.add(obj)

        db.commit()

        db.refresh(obj)

        return obj

    def delete(
        self,
        db: Session,
        obj
    ):

        db.delete(obj)

        db.commit()

    def count(
        self,
        db: Session
    ):

        return (
            db.query(self.model)
            .count()
        )