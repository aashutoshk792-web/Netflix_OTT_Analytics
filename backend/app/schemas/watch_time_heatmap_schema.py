from pydantic import BaseModel


class WatchTimeHeatmapResponse(BaseModel):
    day: str
    hour: str
    watch_time: float