from typing import List

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db

from app.services.recommendation_service import (
    RecommendationService
)

from app.schemas.recommendation_schema import (
    RecommendationResponse,
    ContinueWatchingResponse,
    TrendingContentResponse,
    PopularContentResponse,
)

router = APIRouter(
    prefix="/recommendations",
    tags=["Recommendations"]
)

# ==========================================
# TRENDING CONTENT
# ==========================================

@router.get(
    "/trending",
    response_model=List[TrendingContentResponse]
)
def get_trending_content(
    db: Session = Depends(get_db)
):

    return (
        RecommendationService
        .get_trending_content(
            db=db
        )
    )


# ==========================================
# POPULAR CONTENT
# ==========================================

@router.get(
    "/popular",
    response_model=List[PopularContentResponse]
)
def get_popular_content(
    db: Session = Depends(get_db)
):

    return (
        RecommendationService
        .get_popular_content(
            db=db
        )
    )

    # ==========================================
# SIMILAR CONTENT
# ==========================================

@router.get(
    "/similar/{content_id}",
    response_model=List[RecommendationResponse]
)
def get_similar_content(
    content_id: int,
    db: Session = Depends(get_db)
):

    return (
        RecommendationService
        .get_similar_content(
            content_id=content_id,
            db=db
        )
    )


# ==========================================
# CONTINUE WATCHING
# ==========================================

@router.get(
    "/continue-watching/{user_id}",
    response_model=List[ContinueWatchingResponse]
)
def get_continue_watching(
    user_id: int,
    db: Session = Depends(get_db)
):

    return (
        RecommendationService
        .get_continue_watching(
            user_id=user_id,
            db=db
        )
    )


# ==========================================
# PERSONALIZED RECOMMENDATIONS
# ==========================================

@router.get(
    "/personalized/{user_id}",
    response_model=List[RecommendationResponse]
)
def get_personalized_recommendations(
    user_id: int,
    db: Session = Depends(get_db)
):

    return (
        RecommendationService
        .get_personalized_recommendations(
            user_id=user_id,
            db=db
        )
    )

    # ==========================================
# RECOMMENDATION DASHBOARD
# ==========================================

@router.get(
    "/dashboard/{user_id}"
)
def get_recommendation_dashboard(
    user_id: int,
    db: Session = Depends(get_db)
):

    return (
        RecommendationService
        .get_dashboard_recommendations(
            user_id=user_id,
            db=db
        )
    )


# ==========================================
# CACHE MANAGEMENT
# ==========================================

@router.delete(
    "/cache"
)
def clear_recommendation_cache():

    RecommendationService.clear_recommendation_cache()

    return {
        "success": True,
        "message": "Recommendation cache cleared successfully."
    }


# ==========================================
# HEALTH CHECK
# ==========================================

@router.get(
    "/health"
)
def recommendation_health():

    return {
        "service": "Recommendation Engine",
        "status": "Healthy",
        "version": "1.0.0"
    }