from sqlalchemy.orm import Session

from app.repositories.recommendation_repository import (
    RecommendationRepository
)

from app.core.redis import redis_manager

from app.core.logger import logger


class RecommendationService:

    # ==========================================
    # TRENDING CONTENT
    # ==========================================

    @staticmethod
    def get_trending_content(
        db: Session
    ):

        cache_key = "recommendation:trending"

        cached_data = redis_manager.get(
            cache_key
        )

        if cached_data:

            logger.info(
                "Trending Recommendation Returned From Redis"
            )

            return cached_data

        result = (
            RecommendationRepository
            .get_trending_content(
                db=db
            )
        )

        redis_manager.set(
            key=cache_key,
            value=result,
            ttl=300
        )

        logger.info(
            "Trending Recommendation Cached"
        )

        return result

    # ==========================================
    # POPULAR CONTENT
    # ==========================================

    @staticmethod
    def get_popular_content(
        db: Session
    ):

        cache_key = "recommendation:popular"

        cached_data = redis_manager.get(
            cache_key
        )

        if cached_data:

            logger.info(
                "Popular Recommendation Returned From Redis"
            )

            return cached_data

        result = (
            RecommendationRepository
            .get_popular_content(
                db=db
            )
        )

        redis_manager.set(
            key=cache_key,
            value=result,
            ttl=300
        )

        logger.info(
            "Popular Recommendation Cached"
        )

        return result


    # ==========================================
    # SIMILAR CONTENT
    # ==========================================

    @staticmethod
    def get_similar_content(
        content_id: int,
        db: Session
    ):

        return (
            RecommendationRepository
            .get_similar_content(
                content_id=content_id,
                db=db
            )
        )


    # ==========================================
    # CONTINUE WATCHING
    # ==========================================

    @staticmethod
    def get_continue_watching(
        user_id: int,
        db: Session
    ):

        return (
            RecommendationRepository
            .get_continue_watching(
                user_id=user_id,
                db=db
            )
        )

    # ==========================================
    # PERSONALIZED RECOMMENDATIONS
    # ==========================================

    @staticmethod
    def get_personalized_recommendations(
        user_id: int,
        db: Session
    ):

        return (
            RecommendationRepository
            .get_personalized_recommendations(
                user_id=user_id,
                db=db
            )
        )


    # ==========================================
    # DASHBOARD SUMMARY
    # ==========================================

    @staticmethod
    def get_dashboard_recommendations(
        user_id: int,
        db: Session
    ):

        logger.info(
            f"Loading Recommendation Dashboard For User {user_id}"
        )

        return {

            "trending":
                RecommendationService.get_trending_content(
                    db=db
                ),

            "popular":
                RecommendationService.get_popular_content(
                    db=db
                ),

            "continue_watching":
                RecommendationService.get_continue_watching(
                    user_id=user_id,
                    db=db
                ),

            "recommended":
                RecommendationService.get_personalized_recommendations(
                    user_id=user_id,
                    db=db
                )

        }


    # ==========================================
    # CACHE MANAGEMENT
    # ==========================================

    @staticmethod
    def clear_recommendation_cache():

        keys = [

            "recommendation:trending",

            "recommendation:popular"

        ]

        for key in keys:

            redis_manager.delete(key)

        logger.info(
            "Recommendation Cache Cleared"
        )