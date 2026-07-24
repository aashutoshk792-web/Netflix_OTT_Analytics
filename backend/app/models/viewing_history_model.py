from sqlalchemy import (
    Boolean,
    Column,
    DateTime,
    Float,
    ForeignKey,
    Integer,
    String,
)

from sqlalchemy.sql import func

from app.database.database import Base


class ViewingHistory(Base):
    __tablename__ = "viewing_history"

    history_id = Column(
        Integer,
        primary_key=True,
        index=True,
    )

    user_id = Column(
        Integer,
        ForeignKey("users.user_id"),
        nullable=False,
        index=True,
    )

    content_id = Column(
        Integer,
        ForeignKey("content.content_id"),
        nullable=False,
        index=True,
    )

    watch_time = Column(
        Float,
        nullable=False,
    )

    rating = Column(
        Float,
        nullable=True,
    )

    device = Column(
        String(50),
        nullable=True,
    )

    watch_percentage = Column(
        Float,
        nullable=True,
    )

    completed = Column(
        Boolean,
        default=False,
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