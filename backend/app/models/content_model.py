from sqlalchemy import (
    Boolean,
    Column,
    Date,
    DateTime,
    Float,
    Integer,
    String,
    Text,
)

from sqlalchemy.sql import func

from app.database.database import Base


class Content(Base):
    __tablename__ = "content"

    content_id = Column(
        Integer,
        primary_key=True,
        index=True,
    )

    title = Column(
        String(255),
        nullable=False,
        index=True,
    )

    description = Column(
        Text,
        nullable=True,
    )

    genre = Column(
        String(100),
        index=True,
    )

    content_type = Column(
        String(50),
        nullable=False,
        default="Movie",
    )

    language = Column(
        String(50),
        nullable=True,
    )

    duration = Column(
        Integer,
        nullable=False,
    )

    release_date = Column(
        Date,
        nullable=True,
    )

    maturity_rating = Column(
        String(20),
        nullable=True,
    )

    rating = Column(
        Float,
        nullable=False,
        default=0.0,
    )

    director = Column(
        String(255),
        nullable=True,
    )

    thumbnail_url = Column(
        String(500),
        nullable=True,
    )

    banner_url = Column(
        String(500),
        nullable=True,
    )

    video_url = Column(
        String(500),
        nullable=True,
    )

    cast_members = Column(
        Text,
        nullable=True,
    )

    is_active = Column(
        Boolean,
        default=True,
        nullable=False,
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False,
    )

    updated_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
        nullable=False,
    )