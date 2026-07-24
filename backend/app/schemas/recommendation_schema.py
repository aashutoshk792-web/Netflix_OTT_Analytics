from pydantic import BaseModel
from datetime import date
from typing import Optional


class RecommendationResponse(BaseModel):
    content_id: int
    title: str
    genre: Optional[str]
    content_type: Optional[str]
    language: Optional[str]
    duration: int
    maturity_rating: Optional[str]
    release_date: Optional[date]
    thumbnail_url: Optional[str]


class ContinueWatchingResponse(BaseModel):
    content_id: int
    title: str
    watch_percentage: float
    watch_time: float
    device: str


class TrendingContentResponse(BaseModel):
    content_id: int
    title: str
    genre: Optional[str]
    total_views: int


class PopularContentResponse(BaseModel):
    content_id: int
    title: str
    total_watch_time: float