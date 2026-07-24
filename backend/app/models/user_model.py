from sqlalchemy import (
    Column,
    Integer,
    String,
    Date,
    DateTime,
    Boolean
)

from sqlalchemy.sql import func

from app.database.database import Base


class User(Base):
    __tablename__ = "users"

    user_id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    name = Column(
        String(255),
        nullable=False
    )

    email = Column(
        String(255),
        unique=True,
        index=True
    )

    hashed_password = Column(
        String(500)
    )

    role = Column(
        String(50),
        default="USER"
    )

    is_active = Column(
        Boolean,
        default=True
    )

    age = Column(Integer)

    gender = Column(String(20))

    country = Column(String(100))

    signup_date = Column(Date)

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )

    updated_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now()
    )