from sqlalchemy import func
from sqlalchemy.orm import Session

from app.models.content_model import Content
from app.models.viewing_history_model import (
    ViewingHistory
)


class RecommendationRepository:

    # ==========================================
    # TRENDING CONTENT
    # ==========================================

    @staticmethod
    def get_trending_content(
        db: Session,
        limit: int = 10
    ):

        return (

            db.query(

                Content.content_id,

                Content.title,

                Content.genre,

                func.count(
                    ViewingHistory.history_id
                ).label(
                    "total_views"
                )

            )

            .join(

                ViewingHistory,

                Content.content_id ==
                ViewingHistory.content_id

            )

            .group_by(

                Content.content_id,

                Content.title,

                Content.genre

            )

            .order_by(

                func.count(
                    ViewingHistory.history_id
                ).desc()

            )

            .limit(limit)

            .all()

        )

    # ==========================================
    # POPULAR CONTENT
    # ==========================================

    @staticmethod
    def get_popular_content(
        db: Session,
        limit: int = 10
    ):

        return (

            db.query(

                Content.content_id,

                Content.title,

                func.sum(

                    ViewingHistory.watch_time

                ).label(

                    "total_watch_time"

                )

            )

            .join(

                ViewingHistory,

                Content.content_id ==
                ViewingHistory.content_id

            )

                        .group_by(

                Content.content_id,

                Content.title

            )

            .order_by(

                func.sum(
                    ViewingHistory.watch_time
                ).desc()

            )

            .limit(limit)

            .all()

        )

    # ==========================================
    # SIMILAR CONTENT
    # ==========================================

    @staticmethod
    def get_similar_content(
        content_id: int,
        db: Session,
        limit: int = 10
    ):

        genre = (

            db.query(
                Content.genre
            )

            .filter(
                Content.content_id == content_id
            )

            .scalar()

        )

        return (

            db.query(Content)

            .filter(

                Content.genre == genre,

                Content.content_id != content_id,

                Content.is_active == True

            )

            .limit(limit)

            .all()

        )

    # ==========================================
    # CONTINUE WATCHING
    # ==========================================

    @staticmethod
    def get_continue_watching(
        user_id: int,
        db: Session,
        limit: int = 10
    ):

        return (

            db.query(

                ViewingHistory.content_id,

                Content.title,

                ViewingHistory.watch_percentage,

                ViewingHistory.watch_time,

                ViewingHistory.device

            )

            .join(

                Content,

                Content.content_id ==
                ViewingHistory.content_id

            )

            .filter(

                ViewingHistory.user_id == user_id,

                ViewingHistory.completed == False

            )

            .order_by(

                ViewingHistory.updated_at.desc()

            )

            .limit(limit)

            .all()

        )

            # ==========================================
    # PERSONALIZED RECOMMENDATION
    # ==========================================

    @staticmethod
    def get_personalized_recommendations(
        user_id: int,
        db: Session,
        limit: int = 10
    ):

        watched_subquery = (

            db.query(
                ViewingHistory.content_id
            )

            .filter(
                ViewingHistory.user_id == user_id
            )

            .subquery()

        )

        favorite_genre = (

            db.query(
                Content.genre
            )

            .join(
                ViewingHistory,
                Content.content_id ==
                ViewingHistory.content_id
            )

            .filter(
                ViewingHistory.user_id == user_id
            )

            .group_by(
                Content.genre
            )

            .order_by(
                func.count(
                    Content.genre
                ).desc()
            )

            .first()

        )

        if favorite_genre:

            recommendations = (

                db.query(Content)

                .filter(

                    Content.genre == favorite_genre[0],

                    ~Content.content_id.in_(watched_subquery),

                    Content.is_active == True

                )

                .order_by(
                    Content.release_date.desc()
                )

                .limit(limit)

                .all()

            )

            if recommendations:

                return recommendations

        # ==========================================
        # FALLBACK
        # ==========================================

        return (

            db.query(Content)

            .filter(

                ~Content.content_id.in_(watched_subquery),

                Content.is_active == True

            )

            .order_by(
                Content.release_date.desc()
            )

            .limit(limit)

            .all()

        )